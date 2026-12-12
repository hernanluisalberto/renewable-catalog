// Keys = category names saved in the database (lowercase).
// They must match Models/Catalog.cs in the Blazor admin.
const categoryLabels: Record<string, string> = {
  "solar panels": "Paneles solares",
  inverters: "Inversores",
  batteries: "Baterías",
  "wind turbines": "Aerogeneradores",
  accessories: "Accesorios",
};

export function formatCategory(category: string) {
  return categoryLabels[category.trim().toLowerCase()] ?? category;
}
