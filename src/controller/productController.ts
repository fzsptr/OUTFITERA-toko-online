import { useState, useEffect } from "react";
import type { Product } from "../models/product";
import { productService } from "../services/productService";

export function useProductController() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    productService.getAll().then((data) => {
      setProducts(data);
      setLoading(false);
    });
  }, []);

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return { products: filteredProducts, loading, search, setSearch };
}