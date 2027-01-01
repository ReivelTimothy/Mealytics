import "dotenv/config";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import pg from "pg";

const mode = process.argv[2];
if (!["seed", "verify", "preview"].includes(mode)) throw Error("Expected seed, verify or preview");
if (!process.env.DIRECT_URL) throw Error("Missing DIRECT_URL");
const read = file => readFileSync(new URL(file, import.meta.url), "utf8");
const script = fileURLToPath(new URL("../../scripts/read_seed.py", import.meta.url));
const data = JSON.parse(execFileSync(process.env.PYTHON || "python", [script], {encoding: "utf8"}));
const db = new pg.Client({
    connectionString: process.env.DIRECT_URL,
    ssl: {ca: read("./supabase-ca.crt")},
    connectionTimeoutMillis: 10000,
});
const recipes = data.recipes.map(row => row.slice(0, 6));
const ids = recipes.map(row => row[0]);
const ingredientIds = data.ingredients.map(row => row[0]);

async function insert() {
    await db.query(`INSERT INTO ingredients (id,nama_bahan,jumlah_acuan,satuan,harga_acuan)
        SELECT r->>0,r->>1,(r->>2)::numeric,(r->>3)::ingredient_unit,(r->>4)::numeric
        FROM jsonb_array_elements($1) r ON CONFLICT (id) DO NOTHING`, [JSON.stringify(data.ingredients)]);
    await db.query(`INSERT INTO recipes (id,nama_menu,category,loves,bahan_kunci,porsi_acuan)
        SELECT r->>0,r->>1,r->>2,(r->>3)::int,r->>4,(r->>5)::int
        FROM jsonb_array_elements($1) r ON CONFLICT (id) DO NOTHING`, [JSON.stringify(recipes)]);
    // Skip previously seeded recipes as a whole. Verification rejects partial or changed rows.
    await db.query(`INSERT INTO recipe_ingredients (recipe_id,ingredient_id,jumlah_pakai,bahan_pada_resep)
        SELECT r->>0,r->>1,(r->>2)::numeric,r->>3 FROM jsonb_array_elements($1) r
        WHERE NOT EXISTS (SELECT FROM recipe_ingredients d WHERE d.recipe_id = r->>0)`,
        [JSON.stringify(data.details)]);
}

async function compare(label, expected, sql, keys) {
    const { rows } = await db.query({ text: sql, values: [keys], rowMode: "array" });
    // Compare multisets, retaining duplicate lines from the workbook.
    const sorted = values => values.map(row => JSON.stringify(row)).sort();
    const actual = sorted(rows);
    const wanted = sorted(expected);
    if (actual.length !== wanted.length || wanted.some((row, i) => row !== actual[i])) {
        throw Error("Mismatch: " + label + " expected " + wanted.length + ", found " + actual.length);
    }
    console.log(label, rows.length);
}

async function verify() {
    await compare("Ingredients", data.ingredients, `SELECT id,nama_bahan,jumlah_acuan::float8,
        satuan,harga_acuan::float8 FROM ingredients WHERE id=ANY($1)`, ingredientIds);
    await compare("Recipes", recipes, `SELECT id,nama_menu,category,loves,bahan_kunci,porsi_acuan
        FROM recipes WHERE id=ANY($1)`, ids);
    await compare("Ingredient lines", data.details, `SELECT recipe_id,ingredient_id,jumlah_pakai::float8,
        bahan_pada_resep FROM recipe_ingredients WHERE recipe_id=ANY($1)`, ids);
    await compare("Recipe and portion costs", data.recipes.map(r => [r[0],r[6],r[7]]),
        `WITH totals AS (
            SELECT d.recipe_id, round(sum(d.jumlah_pakai*i.harga_acuan/i.jumlah_acuan)) AS cost
            FROM recipe_ingredients d JOIN ingredients i ON i.id=d.ingredient_id
            WHERE d.recipe_id=ANY($1) GROUP BY d.recipe_id
        )
        SELECT t.recipe_id,t.cost::float8,round(t.cost/r.porsi_acuan)::float8
        FROM totals t JOIN recipes r ON r.id=t.recipe_id`, ids);
}

try {
    await db.connect();
    await db.query(mode === "verify" ? "BEGIN ISOLATION LEVEL REPEATABLE READ READ ONLY" : "BEGIN");
    await db.query("SET LOCAL search_path = public");
    await db.query("SET LOCAL lock_timeout = '5s'");
    if (mode === "preview") {
        const migration = read("./migrations/20270101000000_initial/migration.sql");
        if (!/^BEGIN;[\s\S]+COMMIT;\s*$/.test(migration)) throw Error("Invalid migration wrapper");
        await db.query(migration.trim().slice(6, -7));
    }
    if (mode !== "verify") {
        await db.query("LOCK TABLE ingredients,recipes,recipe_ingredients IN SHARE ROW EXCLUSIVE MODE");
        await insert();
    }
    await verify();
    await db.query(mode === "seed" ? "COMMIT" : "ROLLBACK");
    console.log(mode + " OK");
} catch (err) {
    await db.query("ROLLBACK").catch(() => {});
    console.error(err.code || "Validation failed", err.message);
    process.exitCode = 1;
} finally {
    await db.end();
}
