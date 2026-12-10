export default function Loading() {
  return (
    <main className="mx-auto flex max-w-xl flex-col items-center px-6 py-24 text-center">
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-blue-100 border-t-blue-700" />
      <p className="mt-6 text-lg font-semibold text-slate-700">
        Cargando productos...
      </p>
    </main>
  );
}
