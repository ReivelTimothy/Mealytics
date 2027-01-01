BEGIN;
-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateEnum
CREATE TYPE "user_role" AS ENUM ('user', 'admin');

-- CreateEnum
CREATE TYPE "ingredient_unit" AS ENUM ('g', 'ml', 'butir', 'lembar', 'buah', 'kaleng', 'kantong');

-- CreateTable
CREATE TABLE "users" (
    "id" UUID NOT NULL,
    "username" TEXT NOT NULL,
    "role" "user_role" NOT NULL DEFAULT 'user',
    "last_login_at" TIMESTAMPTZ(3),
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "deleted_at" TIMESTAMPTZ(3),

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "recipes" (
    "id" TEXT NOT NULL,
    "nama_menu" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "loves" INTEGER NOT NULL DEFAULT 0,
    "bahan_kunci" TEXT NOT NULL,
    "porsi_acuan" INTEGER NOT NULL,
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "deleted_at" TIMESTAMPTZ(3),

    CONSTRAINT "recipes_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ingredients" (
    "id" TEXT NOT NULL,
    "nama_bahan" TEXT NOT NULL,
    "jumlah_acuan" DECIMAL(16,6) NOT NULL,
    "satuan" "ingredient_unit" NOT NULL,
    "harga_acuan" DECIMAL(18,2) NOT NULL,

    CONSTRAINT "ingredients_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "recipe_ingredients" (
    "id" BIGSERIAL NOT NULL,
    "recipe_id" TEXT NOT NULL,
    "ingredient_id" TEXT NOT NULL,
    "jumlah_pakai" DECIMAL(16,6) NOT NULL,
    "bahan_pada_resep" TEXT NOT NULL,

    CONSTRAINT "recipe_ingredients_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "recommendation_histories" (
    "id" UUID NOT NULL,
    "user_id" UUID NOT NULL,
    "budget" DECIMAL(18,2) NOT NULL,
    "jumlah_orang" INTEGER NOT NULL,
    "total_biaya" DECIMAL(18,2) NOT NULL,
    "sisa_budget" DECIMAL(18,2) NOT NULL,
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "recommendation_histories_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "recommendation_details" (
    "id" UUID NOT NULL,
    "history_id" UUID NOT NULL,
    "recipe_id" TEXT NOT NULL,
    "jumlah_porsi" INTEGER NOT NULL,
    "biaya_menu" DECIMAL(18,2) NOT NULL,
    "nama_menu_snapshot" TEXT NOT NULL,

    CONSTRAINT "recommendation_details_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "users_username_key" ON "users"("username");

-- CreateIndex
CREATE INDEX "users_deleted_at_created_at_idx" ON "users"("deleted_at", "created_at");

-- CreateIndex
CREATE INDEX "recipes_deleted_at_category_idx" ON "recipes"("deleted_at", "category");

-- CreateIndex
CREATE INDEX "recipe_ingredients_recipe_id_ingredient_id_idx" ON "recipe_ingredients"("recipe_id", "ingredient_id");

-- CreateIndex
CREATE INDEX "recipe_ingredients_ingredient_id_idx" ON "recipe_ingredients"("ingredient_id");

-- CreateIndex
CREATE INDEX "recommendation_histories_user_id_created_at_idx" ON "recommendation_histories"("user_id", "created_at");

-- CreateIndex
CREATE INDEX "recommendation_details_history_id_idx" ON "recommendation_details"("history_id");

-- CreateIndex
CREATE INDEX "recommendation_details_recipe_id_idx" ON "recommendation_details"("recipe_id");

-- AddForeignKey
ALTER TABLE "recipe_ingredients" ADD CONSTRAINT "recipe_ingredients_recipe_id_fkey" FOREIGN KEY ("recipe_id") REFERENCES "recipes"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "recipe_ingredients" ADD CONSTRAINT "recipe_ingredients_ingredient_id_fkey" FOREIGN KEY ("ingredient_id") REFERENCES "ingredients"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "recommendation_histories" ADD CONSTRAINT "recommendation_histories_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "recommendation_details" ADD CONSTRAINT "recommendation_details_history_id_fkey" FOREIGN KEY ("history_id") REFERENCES "recommendation_histories"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "recommendation_details" ADD CONSTRAINT "recommendation_details_recipe_id_fkey" FOREIGN KEY ("recipe_id") REFERENCES "recipes"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE users ADD CONSTRAINT users_auth_fkey FOREIGN KEY (id)
  REFERENCES auth.users(id) ON DELETE RESTRICT;
ALTER TABLE recipes ADD CONSTRAINT recipes_valid CHECK (porsi_acuan > 0 AND loves >= 0);
ALTER TABLE ingredients ADD CONSTRAINT ingredients_valid CHECK (
  jumlah_acuan > 0 AND (harga_acuan > 0 OR (id = 'air' AND harga_acuan = 0))
);
ALTER TABLE recipe_ingredients ADD CONSTRAINT quantity_positive CHECK (jumlah_pakai > 0);
ALTER TABLE recommendation_histories ADD CONSTRAINT history_valid CHECK (
  jumlah_orang > 0 AND total_biaya >= 0 AND sisa_budget >= 0 AND sisa_budget = budget - total_biaya
);
ALTER TABLE recommendation_details ADD CONSTRAINT detail_valid CHECK (jumlah_porsi > 0 AND biaya_menu >= 0);

-- The Express backend uses Prisma. Do not expose tables to the Data API by default.
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE recipes ENABLE ROW LEVEL SECURITY;
ALTER TABLE ingredients ENABLE ROW LEVEL SECURITY;
ALTER TABLE recipe_ingredients ENABLE ROW LEVEL SECURITY;
ALTER TABLE recommendation_histories ENABLE ROW LEVEL SECURITY;
ALTER TABLE recommendation_details ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON users, recipes, ingredients, recipe_ingredients, recommendation_histories,
  recommendation_details FROM anon, authenticated;
COMMIT;
