import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatCategory } from "../../lib/categories";
import { getProduct } from "../../lib/products";
import AddToCartButton from "../../components/AddToCartButton";

interface ProductDetailsProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function ProductDetails({
  params,
}: ProductDetailsProps) {
  const { id } = await params;

  const product = await getProduct(id);

  if (!product) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      <Link
        href="/products"
        className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600 shadow-sm transition hover:border-blue-200 hover:text-blue-700"
      >
        ← Volver al catálogo
      </Link>

      <div className="mt-6 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="grid md:grid-cols-2">
          <div className="relative h-80 bg-gradient-to-br from-slate-50 to-blue-50/70 md:h-[32rem]">
            <Image
              src={product.image}
              alt={product.title}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-contain p-8 sm:p-12"
              priority
            />
          </div>

          <div className="flex flex-col p-8 md:p-12">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
              {formatCategory(product.category)}
            </span>

            <h1 className="mt-3 text-balance text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
              {product.title}
            </h1>

            {product.rating && (
              <p className="mt-3 flex items-center gap-1 text-sm">
                <span className="text-amber-400">
                  {"★".repeat(Math.round(product.rating.rate))}
                </span>
                <span className="text-slate-300">
                  {"★".repeat(5 - Math.round(product.rating.rate))}
                </span>
                <span className="ml-1 text-slate-500">
                  {product.rating.rate} de 5 ({product.rating.count}{" "}
                  opiniones)
                </span>
              </p>
            )}

            <p className="mt-6 text-4xl font-black tracking-tight text-slate-900">
              ${product.price.toFixed(2)}
            </p>

            <div className="mt-6">
              <AddToCartButton product={product} />
            </div>

            <div className="mt-8 rounded-2xl bg-slate-50 p-5">
              <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">
                Descripción
              </h2>
              <p className="mt-2 leading-relaxed text-slate-600">
                {product.description}
              </p>
            </div>

            <div className="mt-auto pt-8">
              <Link
                href="/products"
                className="inline-flex rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-blue-200 hover:text-blue-700"
              >
                Seguir comprando
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
