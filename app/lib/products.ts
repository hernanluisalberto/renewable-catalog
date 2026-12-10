import { cacheLife } from "next/cache";

export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  image: string;
  category: string;
  rating?: {
    rate: number;
    count: number;
  };
}

export async function getProducts(): Promise<Product[]> {
  "use cache";
  cacheLife("hours");

  const response = await fetch("https://fakestoreapi.com/products");

  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }

  return response.json();
}

export async function getProduct(id: string): Promise<Product | null> {
  "use cache";
  cacheLife("hours");

  const response = await fetch(
    `https://fakestoreapi.com/products/${id}`
  );

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error("Failed to fetch product");
  }

  return response.json();
}
