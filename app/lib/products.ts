import { cacheLife, cacheTag } from "next/cache";
import { getSql } from "./db";

export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  image: string;
  category: string;
  rating?: {
    rate: number;
    count: number;
  };
}

// Shown until a product has its own picture (Step 2: Vercel Blob).
export const PLACEHOLDER_IMAGE = "/product-placeholder.svg";

// Tag used to refresh the cached products after an admin change (Step 3).
export const PRODUCTS_TAG = "products";

export interface ProductRow {
  id: number;
  title: string;
  description: string;
  price: number;
  category: string;
  image: string | null;
}

export function toProduct(row: ProductRow): Product {
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    price: Number(row.price),
    category: row.category,
    image: row.image || PLACEHOLDER_IMAGE,
  };
}

export async function getProducts(): Promise<Product[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(PRODUCTS_TAG);

  const sql = getSql();
  const rows = (await sql`
    SELECT id, title, description, price::float8 AS price, category, image
    FROM products
    ORDER BY id
  `) as ProductRow[];

  return rows.map(toProduct);
}

export async function getProduct(id: string): Promise<Product | null> {
  "use cache";
  cacheLife("hours");
  cacheTag(PRODUCTS_TAG);

  // Only whole positive numbers are valid ids (e.g. /products/abc -> 404).
  if (!/^\d+$/.test(id)) {
    return null;
  }

  const sql = getSql();
  const rows = (await sql`
    SELECT id, title, description, price::float8 AS price, category, image
    FROM products
    WHERE id = ${Number(id)}
  `) as ProductRow[];

  return rows[0] ? toProduct(rows[0]) : null;
}
