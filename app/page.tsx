import Link from "next/link";
import ProductCard from "./components/ProductCard";
import { getProducts } from "./lib/products";

export default async function Home() {
  const products = await getProducts();
  const featured = products.slice(0, 8);
  const categories = new Set(products.map((p) => p.category));

  return (
    <main>
      {/* Hero */}
      <section className="relative overflow-hidden bg-slate-950 text-white">
        <div className="absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-blue-500/20 blur-3xl" />
        <div className="absolute -bottom-40 right-0 h-[28rem] w-[28rem] rounded-full bg-emerald-500/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6 py-24 text-center sm:py-32">
          <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-200 backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Catálogo de energía sostenible
          </div>

          <h1 className="mx-auto mt-6 max-w-3xl text-balance text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            ¡Lo buscas, lo encuentras, lo pides!
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-balance text-lg text-blue-100">
            Explora nuestro catálogo, arma tu carrito y haz tu pedido
            en segundos por WhatsApp.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/products"
              className="rounded-full bg-white px-8 py-3.5 font-semibold text-slate-950 shadow-lg transition hover:-translate-y-0.5 hover:bg-slate-100"
            >
              Ver catálogo
            </Link>
            <Link
              href="/cart"
              className="rounded-full border border-white/15 bg-white/5 px-8 py-3.5 font-semibold text-white backdrop-blur transition hover:bg-white/10"
            >
              Ver carrito
            </Link>
          </div>

          <div className="mx-auto mt-16 grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur">
              <p className="text-3xl font-black">{products.length}+</p>
              <p className="mt-1 text-sm text-blue-200">Productos</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur">
              <p className="text-3xl font-black">{categories.size}</p>
              <p className="mt-1 text-sm text-blue-200">Categorías</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur">
              <p className="text-3xl font-black">WhatsApp</p>
              <p className="mt-1 text-sm text-blue-200">Pedidos rápidos</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured products */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-10 flex items-end justify-between gap-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
              Destacados
            </p>
            <h2 className="mt-2 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
              Productos que enamoran
            </h2>
            <p className="mt-2 text-slate-600">
              Una selección de nuestros artículos más populares.
            </p>
          </div>
          <Link
            href="/products"
            className="hidden rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-blue-200 hover:text-blue-700 sm:block"
          >
            Ver todos los productos →
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-8 text-center sm:hidden">
          <Link
            href="/products"
            className="text-sm font-semibold text-blue-700 hover:underline"
          >
            Ver todos los productos →
          </Link>
        </div>
      </section>
    </main>
  );
}
