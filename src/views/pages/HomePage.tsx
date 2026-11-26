
import { ProductCard } from "../components/ProductCard";
import type { Product } from "../../models/product";
import { useProductController } from "../../controller/productController";
import { Input } from "../../components/ui/input";

interface Props {
  onAddToCart: (product: Product) => void;
}

export function HomePage({ onAddToCart }: Props) {
  const { products, loading, search, setSearch } = useProductController();

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Produk Kami</h1>
      <Input
        placeholder="Cari produk..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="max-w-sm mb-6"
      />
      {loading ? (
        <p>Memuat produk...</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      )}
    </div>
  );
}