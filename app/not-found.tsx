import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex max-w-xl flex-col items-center px-6 py-24 text-center">
      <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-700">
        404
      </p>
      <h1 className="mt-3 text-4xl font-black tracking-tight text-slate-900">
        Página no encontrada
      </h1>
      <p className="mt-3 text-slate-600">
        La página que buscas no existe o fue movida.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-full bg-blue-700 px-8 py-3 font-semibold text-white shadow-sm transition hover:bg-blue-800"
      >
        Volver al inicio
      </Link>
    </main>
  );
}
