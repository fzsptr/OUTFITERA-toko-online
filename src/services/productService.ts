import type { Product } from "../models/product";

const mockProducts: Product[] = [
  {
    id: "1",
    name: "Sepatu Sneakers",
    price: 450000,
    image: "https://images.pexels.com/photos/20547378/pexels-photo-20547378.jpeg",
    category: "Sepatu",
    stock: 10,
    description: "Sepatu sneakers nyaman untuk sehari-hari.",
  },
  {
    id: "2",
    name: "Kaos Polos",
    price: 85000,
    image: "https://images.pexels.com/photos/8146451/pexels-photo-8146451.jpeg",
    category: "Pakaian",
    stock: 25,
    description: "Kaos polos berkualitas tinggi.",
  },
  {
    id: "3",
    name: "Tas Ransel",
    price: 320000,
    image: "https://images.pexels.com/photos/2422476/pexels-photo-2422476.png",
    category: "Tas",
    stock: 8,
    description: "Tas ransel dengan banyak kompartemen.",
  },
];

export const productService = {
  getAll: (): Promise<Product[]> =>
    Promise.resolve(mockProducts),

  getById: (id: string): Promise<Product | undefined> =>
    Promise.resolve(mockProducts.find((p) => p.id === id)),

  getByCategory: (category: string): Promise<Product[]> =>
    Promise.resolve(mockProducts.filter((p) => p.category === category)),
};