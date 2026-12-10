const categoryLabels: Record<string, string> = {
  electronics: "Electrónica",
  jewelery: "Joyería",
  "men's clothing": "Ropa de hombre",
  "women's clothing": "Ropa de mujer",
};

export function formatCategory(category: string) {
  return categoryLabels[category.trim().toLowerCase()] ?? category;
}
