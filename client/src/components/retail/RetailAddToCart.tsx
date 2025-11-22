import { Button } from "@/components/ui/button";
import { ShoppingCart } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import type { Produce } from "@shared/schema";

interface RetailAddToCartProps {
  product: Produce;
  quantity: number;
  onSuccess?: () => void;
}

export function RetailAddToCart({ product, quantity, onSuccess }: RetailAddToCartProps) {
  const { addToCart } = useCart();
  const [isAdding, setIsAdding] = useState(false);

  const handleAddToCart = async () => {
    if (quantity < 1) return;

    setIsAdding(true);
    try {
      await addToCart({
        productId: Number(product.id),
        name: product.name,
        pricePerKg: Number(product.currentPrice),
        quantityKg: quantity,
        maxAvailableKg: product.quantityKg,
        image: product.image,
      });
      onSuccess?.();
    } catch (error) {
      // Error handling is done in CartContext
      console.error("Failed to add to cart:", error);
    } finally {
      setIsAdding(false);
    }
  };

  return (
    <Button
      size="lg"
      className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold"
      onClick={handleAddToCart}
      disabled={isAdding || quantity < 1}
    >
      <ShoppingCart className="h-5 w-5 mr-2" />
      Add to Cart
    </Button>
  );
}
