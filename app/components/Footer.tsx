"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-800 bg-slate-950 text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="text-lg font-black text-white">
            Todo<span className="text-emerald-400">EncargoAqui</span>
          </p>
          <p className="mt-1 text-xs font-semibold uppercase tracking-widest text-emerald-300">
            ¡Lo buscas, lo encuentras, lo pides!
          </p>
          <p className="mt-4 text-sm leading-relaxed text-slate-400">
            Tu catálogo digital. Productos de calidad con entrega rápida
            y confiable. Pide fácil y paga por WhatsApp.
          </p>
        </div>

        <div>
          <h3 className="mb-4 font-semibold text-white">Enlaces rápidos</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/" className="transition hover:text-white">
                Inicio
              </Link>
            </li>
            <li>
              <Link href="/products" className="transition hover:text-white">
                Productos
              </Link>
            </li>
            <li>
              <Link href="/cart" className="transition hover:text-white">
                Carrito
              </Link>
            </li>
            <li>
              <Link href="/about" className="transition hover:text-white">
                Sobre nosotros
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-semibold text-white">Contacto</h3>
          <ul className="space-y-2 text-sm">
            <li>+507 631-39064</li>
            <li>+507 631-39060</li>
            <li>
              <a
                href="https://wa.me/50760139064"
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-white"
              >
                Escríbenos por WhatsApp
              </a>
            </li>
            <li>hernanluisalberto42@gmail.com</li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-semibold text-white">Cómo funciona</h3>
          <ul className="space-y-2 text-sm">
            <li>1. Explora el catálogo</li>
            <li>2. Agrega productos a tu carrito</li>
            <li>3. Envía tu pedido por WhatsApp</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-800 py-6 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} TodoEncargoAqui. Todos los derechos reservados.
      </div>
    </footer>
  );
}
