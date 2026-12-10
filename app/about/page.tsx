import Link from "next/link";

export default function About() {
  return (
    <main>
      <section className="relative overflow-hidden bg-slate-950 text-white">
        <div className="absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-blue-500/20 blur-3xl" />
        <div className="absolute -bottom-40 right-0 h-[28rem] w-[28rem] rounded-full bg-emerald-500/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6 py-20 text-center">
          <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-200 backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Sobre nosotros
          </div>
          <h1 className="mx-auto mt-6 max-w-3xl text-balance text-4xl font-black tracking-tight sm:text-5xl">
            Productos sostenibles, pedidos simples.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-balance text-lg text-blue-100">
            TodoEncargoAqui te ayuda a descubrir productos de calidad, armar tu
            carrito y hacer pedidos rápido por WhatsApp.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-6 lg:grid-cols-3">
          <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-slate-900">Nuestra misión</h2>
            <p className="mt-3 leading-relaxed text-slate-600">
              Facilitar la búsqueda de los productos correctos y el pedido sin
              complicaciones. Nos enfocamos en catálogos claros, comunicación
              rápida y un checkout sencillo.
            </p>
          </article>

          <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-slate-900">Qué hacemos</h2>
            <p className="mt-3 leading-relaxed text-slate-600">
              Reunimos un catálogo de productos, detalles de pedido claros y
              pedidos directos por WhatsApp para que consigas lo que necesitas
              con menos esfuerzo.
            </p>
          </article>

          <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-slate-900">Por qué elegirnos</h2>
            <p className="mt-3 leading-relaxed text-slate-600">
              Navegación simple, precios transparentes y soporte personal por
              WhatsApp. Mantenemos el proceso rápido, amable y fácil de seguir.
            </p>
          </article>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-6 rounded-3xl border border-blue-100 bg-blue-50/70 p-8 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-2xl font-black tracking-tight text-slate-900">
              ¿Listo para pedir?
            </h2>
            <p className="mt-2 text-slate-600">
              Explora el catálogo y envía tu pedido en pocos clics.
            </p>
          </div>
          <Link
            href="/products"
            className="rounded-full bg-blue-700 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-blue-800"
          >
            Ver productos
          </Link>
        </div>
      </section>
    </main>
  );
}
