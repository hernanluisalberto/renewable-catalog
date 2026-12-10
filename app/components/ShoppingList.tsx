"use client";

import { useState } from "react";

interface Product {
  id: string;
  name: string;
  price: number;
}

const availableProducts: Product[] = [
  { id: "solar-panel", name: "Solar Panel 550W", price: 180 },
  { id: "solar-inverter", name: "Hybrid Inverter", price: 750 },
  { id: "lithium-battery", name: "Lithium Battery 5kWh", price: 1200 },
];

export default function ShoppingList() {
  const [selectedProducts, setSelectedProducts] = useState<Product[]>([]);

  function addProduct(product: Product) {
    setSelectedProducts((currentProducts) => [
      ...currentProducts,
      product,
    ]);
  }

  function removeProduct(id: string) {
    setSelectedProducts((currentProducts) =>
      currentProducts.filter((product) => product.id !== id)
    );
  }

  const total = selectedProducts.reduce(
    (sum, product) => sum + product.price,
    0
  );

  return (
    <main className="mx-auto max-w-4xl p-8">
      <h1 className="mb-6 text-3xl font-bold">
        Renewable Energy Products
      </h1>

      <div className="grid gap-4 md:grid-cols-3">
        {availableProducts.map((product) => (
          <div key={product.id} className="rounded-lg border p-4">
            <h2 className="font-bold">{product.name}</h2>

            <p className="my-3 text-blue-700">
              ${product.price}
            </p>

            <button
              onClick={() => addProduct(product)}
              className="rounded bg-blue-600 px-3 py-2 text-white"
            >
              Add to list
            </button>
          </div>
        ))}
      </div>

      <section className="mt-10 rounded-lg border p-6">
        <h2 className="mb-4 text-2xl font-bold">
          My Shopping List ({selectedProducts.length})
        </h2>

        {selectedProducts.length === 0 ? (
          <p className="text-gray-500">
            You haven&apos;t selected any products.
          </p>
        ) : (
          selectedProducts.map((product, index) => (
            <div
              key={`${product.id}-${index}`}
              className="flex items-center justify-between border-b py-3"
            >
              <span>{product.name} - ${product.price}</span>

              <button
                onClick={() => removeProduct(product.id)}
                className="text-red-600"
              >
                Remove
              </button>
            </div>
          ))
        )}

        <p className="mt-5 text-xl font-bold">
          Total: ${total.toLocaleString("en-US")}
        </p>
      </section>
    </main>
  );
}