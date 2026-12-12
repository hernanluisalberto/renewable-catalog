import { timingSafeEqual } from "node:crypto";
import { del, put } from "@vercel/blob";
import { revalidateTag } from "next/cache";
import { getSql } from "./db";
import { PRODUCTS_TAG, toProduct, type Product, type ProductRow } from "./products";

// ---------------------------------------------------------------------------
// Security: only the Blazor admin (which knows ADMIN_API_KEY) may change data.
// ---------------------------------------------------------------------------
export function isAuthorized(request: Request): boolean {
  const expected = process.env.ADMIN_API_KEY;
  const received = request.headers.get("x-api-key");
  if (!expected || !received) return false;

  const a = Buffer.from(received);
  const b = Buffer.from(expected);
  // Compares without revealing how many characters matched.
  return a.length === b.length && timingSafeEqual(a, b);
}

export const unauthorized = () => Response.json({ error: "Unauthorized" }, { status: 401 });
export const notFound = () => Response.json({ error: "Not found" }, { status: 404 });
export const badRequest = (error: string) => Response.json({ error }, { status: 400 });

export function parseId(value: string): number | null {
  return /^\d+$/.test(value) ? Number(value) : null;
}

// ---------------------------------------------------------------------------
// Form fields sent by the Blazor admin (multipart/form-data)
// ---------------------------------------------------------------------------
export interface ProductInput {
  title: string;
  price: number;
  description: string;
  category: string;
}

export function readProductInput(form: FormData): ProductInput | string {
  const title = String(form.get("title") ?? "").trim();
  const description = String(form.get("description") ?? "").trim();
  const category = String(form.get("category") ?? "").trim();
  const price = Number(form.get("price"));

  if (!title) return "title is required";
  if (!description) return "description is required";
  if (!category) return "category is required";
  if (!Number.isFinite(price) || price <= 0) return "price must be a number greater than 0";

  return { title, description, category, price };
}

// Vercel functions accept at most 4.5 MB per request.
export const MAX_IMAGE_BYTES = 4 * 1024 * 1024;

export function readImage(form: FormData): File | null | string {
  const image = form.get("image");
  if (!(image instanceof File) || image.size === 0) return null;
  if (!image.type.startsWith("image/")) return "the file must be an image";
  if (image.size > MAX_IMAGE_BYTES) return "the image must be 4 MB or smaller";
  return image;
}

// ---------------------------------------------------------------------------
// Vercel Blob (pictures). Uses BLOB_READ_WRITE_TOKEN automatically.
// ---------------------------------------------------------------------------
export async function uploadImage(image: File): Promise<string> {
  const blob = await put(`products/${image.name}`, image, {
    access: "public",
    addRandomSuffix: true, // panel.jpg -> panel-Xk3p9.jpg, names never clash
    contentType: image.type,
  });
  return blob.url;
}

// Only delete pictures stored in our Blob store (never placeholders or other URLs).
export async function deleteImage(url: string | null) {
  if (url?.includes(".blob.vercel-storage.com/")) await del(url);
}

// ---------------------------------------------------------------------------
// Neon (product fields). Your table: id, slug, title, description, price,
// category, image, created_at
// ---------------------------------------------------------------------------
const COLUMNS = "id, title, description, price::float8 AS price, category, image";

// "Solar Panel 450W" -> "solar-panel-450w-k3x9q2" (slug must be unique)
function makeSlug(title: string): string {
  const base = title
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "") // remove accents
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
  return `${base || "product"}-${Math.random().toString(36).slice(2, 8)}`;
}

export async function listAllProducts(): Promise<Product[]> {
  const sql = getSql();
  const rows = (await sql.query(`SELECT ${COLUMNS} FROM products ORDER BY id DESC`)) as ProductRow[];
  return rows.map(toProduct);
}

// Returns the raw row (image can be null) so we know if a real picture exists.
export async function findProductRow(id: number): Promise<ProductRow | null> {
  const sql = getSql();
  const rows = (await sql.query(`SELECT ${COLUMNS} FROM products WHERE id = $1`, [id])) as ProductRow[];
  return rows[0] ?? null;
}

export async function insertProduct(input: ProductInput, image: string): Promise<Product> {
  const sql = getSql();
  const rows = (await sql`
    INSERT INTO products (slug, title, description, price, category, image)
    VALUES (${makeSlug(input.title)}, ${input.title}, ${input.description},
            ${input.price}, ${input.category}, ${image})
    RETURNING id, title, description, price::float8 AS price, category, image
  `) as ProductRow[];
  return toProduct(rows[0]);
}

export async function updateProduct(
  id: number,
  input: ProductInput,
  image: string | null,
): Promise<Product | null> {
  const sql = getSql();
  const rows = (await sql`
    UPDATE products
    SET title = ${input.title}, description = ${input.description},
        price = ${input.price}, category = ${input.category}, image = ${image}
    WHERE id = ${id}
    RETURNING id, title, description, price::float8 AS price, category, image
  `) as ProductRow[];
  return rows[0] ? toProduct(rows[0]) : null;
}

export async function deleteProductRow(id: number): Promise<ProductRow | null> {
  const sql = getSql();
  const rows = (await sql`
    DELETE FROM products WHERE id = ${id}
    RETURNING id, title, description, price::float8 AS price, category, image
  `) as ProductRow[];
  return rows[0] ?? null;
}

// Tell the store "products changed": the next visitor gets fresh data.
export function refreshStore() {
  revalidateTag(PRODUCTS_TAG, { expire: 0 });
}
