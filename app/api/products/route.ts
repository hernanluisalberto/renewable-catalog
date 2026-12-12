import { connection } from "next/server";
import { listAllProducts } from "../../lib/admin";

// GET /api/products -> all products, always fresh (used by the Blazor admin)
export async function GET() {
  await connection(); // run on every request, never prerender at build time
  return Response.json(await listAllProducts());
}
