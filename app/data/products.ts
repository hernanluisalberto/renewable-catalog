export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
}

export const products: Product[] = [
  {
    id: "solar-panel",
    name: "Solar Panel 550W",
    description: "High-efficiency solar panel for residential systems.",
    price: 180,
    category: "Solar Panels",
  },
  {
    id: "solar-inverter",
    name: "Hybrid Solar Inverter",
    description: "Hybrid inverter for solar energy systems.",
    price: 750,
    category: "Inverters",
  },
  {
    id: "lithium-battery",
    name: "Lithium Battery 5kWh",
    description: "Energy storage battery for home solar installations.",
    price: 1200,
    category: "Batteries",
  },
];