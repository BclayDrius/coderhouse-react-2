export const products = [
  {
    id: "1",
    title: "Plan Hipertrofia",
    description: "Crecimiento muscular con volumen moderado-alto.",
    benefits: ["Masa muscular", "Fuerza", "Técnica"],
    duration: "8-12 semanas",
    level: "Todos",
    category: "hipertrofia",
    price: 19999,
  },
  {
    id: "2",
    title: "Plan Powerlifting",
    description: "Fuerza máxima en sentadilla, banca y peso muerto.",
    benefits: ["Fuerza máxima", "Técnica", "Potencia"],
    duration: "12 semanas",
    level: "Intermedio-Avanzado",
    category: "powerlifting",
    price: 24999,
  },
  {
    id: "3",
    title: "Plan Jiu-Jitsu (BJJ)",
    description: "Técnica y acondicionamiento para grappling.",
    benefits: ["Autodefensa", "Acondicionamiento", "Disciplina"],
    duration: "Continuo",
    level: "Todos",
    category: "bjj",
    price: 14999,
  },
];

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export async function getProducts() {
  await delay(600);
  return products;
}

export async function getProductsByCategory(categoryId) {
  await delay(600);
  return products.filter((p) => p.category === categoryId);
}

export async function getProductById(productId) {
  await delay(600);
  return products.find((p) => p.id === String(productId));
}
