import { connection } from "next/server";
import { findProductRow, notFound, parseId } from "../../../lib/admin";
import { toProduct } from "../../../lib/products";

// GET /api/products/5 -> one product, or 404
export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  await connection();
  const id = parseId((await params).id);
  const row = id ? await findProductRow(id) : null;
  return row ? Response.json(toProduct(row)) : notFound();
}
