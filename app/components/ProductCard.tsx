import Image from "next/image";
import Link from "next/link";
import { formatCategory } from "../lib/categories";
import type { Product } from "../lib/products";
import AddToCartButton from "./AddToCartButton";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl">
      <Link href={`/products/${product.id}`} className="flex flex-1 flex-col">
        <div className="relative h-56 overflow-hidden bg-gradient-to-br from-slate-50 to-blue-50/70">
          <Image
            src={product.image}
            alt={product.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-contain p-5 transition-transform duration-300 group-hover:scale-105"
          />
          <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-blue-700 shadow-sm backdrop-blur">
            {formatCategory(product.category)}
          </span>
        </div>

        <div className="flex flex-1 flex-col p-5">
          <h3 className="line-clamp-2 font-semibold text-slate-900 transition-colors group-hover:text-blue-700">
            {product.title}
          </h3>

          {product.rating && (
            <p className="mt-2 flex items-center gap-1 text-sm">
              <span className="text-amber-400">
                {"★".repeat(Math.round(product.rating.rate))}
              </span>
              <span className="text-slate-400">
                {"★".repeat(5 - Math.round(product.rating.rate))}
              </span>
              <span className="ml-1 text-slate-500">
                {product.rating.rate} ({product.rating.count})
              </span>
            </p>
          )}

          <div className="mt-auto flex items-center justify-between pt-4">
            <span className="text-xl font-bold text-slate-900">
              ${product.price.toFixed(2)}
            </span>
            <span className="text-sm font-semibold text-blue-700 transition-transform group-hover:translate-x-0.5">
              Ver detalles →
            </span>
          </div>
        </div>
      </Link>

      <div className="px-5 pb-5">
        <AddToCartButton product={product} />
      </div>
    </article>
  );
}
