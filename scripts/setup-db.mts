// Creates the "products" table and adds the products from app/data/products.ts.
// Safe to run many times: existing products are updated, not duplicated.
//
// Run with:  npm run db:setup

import { neon } from "@neondatabase/serverless";
import { products } from "../app/data/products.ts";

const url = process.env.DATABASE_URL;

if (!url) {
  console.error("DATABASE_URL is missing in .env.local");
  process.exit(1);
}

const sql = neon(url);

await sql`
  CREATE TABLE IF NOT EXISTS products (
    id          SERIAL PRIMARY KEY,
    slug        TEXT NOT NULL UNIQUE,
    title       TEXT NOT NULL,
    description TEXT NOT NULL DEFAULT '',
    price       NUMERIC(10, 2) NOT NULL CHECK (price >= 0),
    category    TEXT NOT NULL,
    image       TEXT,
    created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
  )
`;
console.log("✓ Table 'products' is ready");

for (const product of products) {
  await sql`
    INSERT INTO products (slug, title, description, price, category)
    VALUES (${product.id}, ${product.name}, ${product.description}, ${product.price}, ${product.category})
    ON CONFLICT (slug) DO UPDATE SET
      title       = EXCLUDED.title,
      description = EXCLUDED.description,
      price       = EXCLUDED.price,
      category    = EXCLUDED.category
  `;
  console.log(`✓ ${product.name}`);
}

const [{ count }] = await sql`SELECT count(*)::int AS count FROM products`;
console.log(`\nDone. The database has ${count} products.`);
