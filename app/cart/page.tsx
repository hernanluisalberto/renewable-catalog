"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "../components/CartContext";

const WHATSAPP_NUMBER = "50763139064";

export default function CartPage() {
  const { items, removeItem, updateQuantity, clear, total, count } = useCart();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");

  function sendWhatsAppOrder() {
    if (!name.trim() || !phone.trim()) {
      alert("Ingresa tu nombre y número de teléfono.");
      return;
    }

    if (items.length === 0) {
      alert("Tu carrito está vacío.");
      return;
    }

    const orderLines = items.map(
      (item) =>
        `- ${item.title} x${item.quantity} = $${(
          item.price * item.quantity
        ).toFixed(2)}`
    );

    const message = [
      "Hola! Quiero hacer este pedido.",
      "",
      `Cliente: ${name}`,
      `Teléfono: ${phone}`,
      address.trim() ? `Dirección de entrega: ${address}` : null,
      notes.trim() ? `Notas: ${notes}` : null,
      "",
      "Pedido:",
      ...orderLines,
      "",
      `Total: $${total.toFixed(2)}`,
    ]
      .filter(Boolean)
      .join("\n");

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank");
    clear();
  }

  if (items.length === 0) {
    return (
      <main className="mx-auto flex max-w-3xl flex-col items-center px-6 py-24 text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-slate-100 text-slate-500">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-9 w-9"
          >
            <circle cx="9" cy="21" r="1" />
            <circle cx="20" cy="21" r="1" />
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
          </svg>
        </div>
        <h1 className="mt-6 text-3xl font-black tracking-tight text-slate-900">
          Tu carrito
        </h1>
        <p className="mt-3 max-w-md text-slate-600">
          Tu carrito está vacío. Explora el catálogo para agregar productos.
        </p>
        <Link
          href="/products"
          className="mt-8 rounded-full bg-blue-700 px-8 py-3.5 font-semibold text-white shadow-sm transition hover:bg-blue-800"
        >
          Ver productos
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
            Carrito
          </p>
          <h1 className="mt-2 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
            Tu carrito
          </h1>
          <p className="mt-2 text-slate-600">
            {count} artículo{count === 1 ? "" : "s"} listo
            {count === 1 ? "" : "s"} para pagar.
          </p>
        </div>
        <button
          type="button"
          onClick={clear}
          className="self-start rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600 shadow-sm transition hover:border-red-200 hover:text-red-600 sm:self-auto"
        >
          Vaciar carrito
        </button>
      </div>

      <div className="grid gap-8 lg:grid-cols-5">
        {/* Items */}
        <div className="space-y-4 lg:col-span-3">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center"
            >
              <div className="relative h-24 w-24 shrink-0 rounded-xl bg-slate-50 ring-1 ring-slate-100">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="96px"
                  className="object-contain p-2"
                />
              </div>

              <div className="min-w-0 flex-1">
                <h2 className="truncate font-semibold text-slate-900">
                  {item.title}
                </h2>
                <p className="mt-1 font-bold text-blue-700">
                  ${item.price.toFixed(2)}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-blue-200 hover:text-blue-700"
                  aria-label="Disminuir cantidad"
                >
                  −
                </button>
                <span className="w-10 text-center font-semibold text-slate-900">
                  {item.quantity}
                </span>
                <button
                  type="button"
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-blue-200 hover:text-blue-700"
                  aria-label="Aumentar cantidad"
                >
                  +
                </button>
              </div>

              <p className="w-24 text-right font-bold text-slate-900 sm:w-20">
                ${(item.price * item.quantity).toFixed(2)}
              </p>

              <button
                type="button"
                onClick={() => removeItem(item.id)}
                className="self-start rounded-full px-3 py-1.5 text-sm font-semibold text-red-600 transition hover:bg-red-50 sm:self-auto"
              >
                Quitar
              </button>
            </div>
          ))}
        </div>

        {/* Checkout */}
        <div className="h-fit rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:sticky lg:top-24 lg:col-span-2">
          <h2 className="text-xl font-bold text-slate-900">Finalizar pedido</h2>

          <div className="mt-4 space-y-3">
            <input
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Tu nombre *"
              className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
            />
            <input
              type="tel"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              placeholder="Número de teléfono *"
              className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
            />
            <input
              type="text"
              value={address}
              onChange={(event) => setAddress(event.target.value)}
              placeholder="Dirección de entrega (opcional)"
              className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
            />
            <textarea
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              placeholder="Notas adicionales (opcional)"
              rows={3}
              className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
            />
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-slate-200 pt-4">
            <span className="text-lg font-bold text-slate-900">Total</span>
            <span className="text-2xl font-black text-blue-700">
              ${total.toFixed(2)}
            </span>
          </div>

          <button
            type="button"
            onClick={sendWhatsAppOrder}
            className="mt-4 w-full rounded-xl bg-gradient-to-r from-emerald-600 to-green-600 px-6 py-3.5 font-bold text-white shadow-sm transition hover:from-emerald-700 hover:to-green-700"
          >
            Enviar pedido por WhatsApp
          </button>

          <p className="mt-3 text-center text-xs text-slate-500">
            Serás redirigido a WhatsApp con los detalles de tu pedido.
          </p>
        </div>
      </div>
    </main>
  );
}
