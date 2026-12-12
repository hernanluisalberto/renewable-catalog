import {
  badRequest,
  insertProduct,
  isAuthorized,
  readImage,
  readProductInput,
  refreshStore,
  unauthorized,
  uploadImage,
} from "../../../lib/admin";

// POST /api/admin/products -> create a product (fields + picture)
export async function POST(request: Request) {
  if (!isAuthorized(request)) return unauthorized();

  const form = await request.formData();

  const input = readProductInput(form);
  if (typeof input === "string") return badRequest(input);

  const image = readImage(form);
  if (typeof image === "string") return badRequest(image);
  if (!image) return badRequest("image is required");

  const imageUrl = await uploadImage(image);            // 1. picture -> Vercel Blob
  const product = await insertProduct(input, imageUrl); // 2. fields + URL -> Neon
  refreshStore();                                       // 3. store shows it right away

  return Response.json(product, { status: 201 });
}
