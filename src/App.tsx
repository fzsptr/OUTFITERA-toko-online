import { ShoppingCart } from "lucide-react";
import { useCartController } from "./controller/cartController";
import { Button } from "./components/ui/button";
import { Badge } from "./components/ui/badge";
import { HomePage } from "./views/pages/HomePage";

export default function App() {
  const { cart, addToCart, removeFromCart, updateQuantity } =
    useCartController();

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b sticky top-0 bg-background z-10">
        <div className="mx-auto px-4 py-3 flex justify-between items-center">
          <h1 className="text-xl font-bold">OUTFITERA</h1>
          <Button variant="outline" className="relative">
            <ShoppingCart className="w-5 h-5 mr-2" />
            Keranjang
            {cart.totalItems > 0 && (
              <Badge className="absolute -top-2 -right-2 w-5 h-5 p-0 flex items-center justify-center">
                {cart.totalItems}
              </Badge>
            )}
          </Button>
        </div>
      </header>

      <HomePage onAddToCart={addToCart} />
    </div>
  );
}