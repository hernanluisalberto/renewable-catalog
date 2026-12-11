const categoryLabels: Record<string, string> = {
  "solar panels": "Paneles solares",
  inverters: "Inversores",
  batteries: "Baterías",
};

export function formatCategory(category: string) {
  return categoryLabels[category.trim().toLowerCase()] ?? category;
}
