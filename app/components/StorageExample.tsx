"use client";

import { useEffect, useState } from "react";

export default function StorageExample() {
  const [name, setName] = useState("");

  useEffect(() => {
    localStorage.setItem("customerName", name);
  }, [name]);

  return (
    <div className="rounded-lg border p-6">
      <h2 className="text-xl font-bold">
        Customer Information
      </h2>

      <input
        type="text"
        value={name}
        onChange={(event) => setName(event.target.value)}
        placeholder="Enter your name"
        className="mt-4 rounded border p-2"
      />

      <p className="mt-3">
        Hello, {name || "Customer"}!
      </p>
    </div>
  );
}