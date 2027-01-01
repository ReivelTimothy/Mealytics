import { readFileSync } from 'node:fs';
import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../generated/prisma/client.js';

let client: PrismaClient | undefined;

export function getPrisma() {
    const connectionString = process.env.DATABASE_URL;
    if (!connectionString) throw new Error('DATABASE_URL is required');
    return client ??= new PrismaClient({
        adapter: new PrismaPg({
            connectionString,
            ssl: { ca: readFileSync(new URL('../../prisma/supabase-ca.crt', import.meta.url), 'utf8') },
            connectionTimeoutMillis: 5000,
            max: 5,
        }),
    });
}

export async function checkDatabase() {
    await getPrisma().$queryRaw`SELECT 1`;
}
