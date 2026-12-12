import {
  badRequest,
  deleteImage,
  deleteProductRow,
  findProductRow,
  isAuthorized,
  notFound,
  parseId,
  readImage,
  readProductInput,
  refreshStore,
  unauthorized,
  updateProduct,
  uploadImage,
} from "../../../../lib/admin";

type Context = { params: Promise<{ id: string }> };

// PUT /api/admin/products/5 -> edit (the picture is optional)
export async function PUT(request: Request, { params }: Context) {
  if (!isAuthorized(request)) return unauthorized();

  const id = parseId((await params).id);
  const current = id ? await findProductRow(id) : null;
  if (!id || !current) return notFound();

  const form = await request.formData();

  const input = readProductInput(form);
  if (typeof input === "string") return badRequest(input);

  const image = readImage(form);
  if (typeof image === "string") return badRequest(image);

  // New picture? upload it. No picture? keep the current one.
  const imageUrl = image ? await uploadImage(image) : current.image;

  const product = await updateProduct(id, input, imageUrl);
  if (!product) return notFound();

  if (image) await deleteImage(current.image); // remove the old picture from Blob
  refreshStore();

  return Response.json(product);
}

// DELETE /api/admin/products/5 -> deletes the row and its picture
export async function DELETE(request: Request, { params }: Context) {
  if (!isAuthorized(request)) return unauthorized();

  const id = parseId((await params).id);
  const deleted = id ? await deleteProductRow(id) : null;
  if (!deleted) return notFound();

  await deleteImage(deleted.image);
  refreshStore();

  return Response.json({ deleted: true });
}
