import { useState } from "react";
import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useBuyerContext, BuyerType } from "@/context/BuyerContext";
import { resolveProductImage } from "@/lib/resolveProductImage";
import { getContinueShoppingRoute, getCheckoutRoute } from "@/utils/routingUtils";

/**
 * Apple-Inspired Cart Page
 * Clean, minimal, with clear pricing summary and smooth interactions
 */
export default function CartApple() {
  const [, navigate] = useLocation();
  const { items, removeFromCart, updateQuantity, total } = useCart();
  const { buyerType } = useBuyerContext();
  const [quantities, setQuantities] = useState<Record<number, number>>({});

  const deliveryFee = total > 500 ? 0 : 50;
  const platformFee = total * 0.02;
  const grandTotal = total + deliveryFee + platformFee;

  if (items.length === 0) {
    return <EmptyCart navigate={navigate} buyerType={buyerType} />;
  }

  const handleQuantityChange = (productId: number, newQty: number, maxAvailable: number) => {
    const maxAllowed = buyerType === "retail" ? Math.min(50, maxAvailable) : maxAvailable;
    const finalQty = Math.max(1, Math.min(newQty, maxAllowed));
    updateQuantity(productId, finalQty);
  };

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Header */}
      <div className="bg-white border-b border-neutral-200">
        <div className="max-w-6xl mx-auto px-8 py-8">
          <h1 className="text-apple-5xl font-bold text-neutral-900 tracking-tight">Cart</h1>
          <p className="text-apple-base text-neutral-600 mt-2">{items.length} {items.length === 1 ? 'item' : 'items'}</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-8 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item, index) => (
              <motion.div
                key={item.productId}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-white rounded-3xl p-6 shadow-apple-card border border-neutral-200/40"
              >
                <div className="flex gap-6">
                  {/* Product Image */}
                  <div className="w-28 h-28 bg-gradient-to-br from-neutral-50 to-neutral-100 rounded-2xl overflow-hidden flex-shrink-0">
                    <img
                      src={resolveProductImage(item.image)}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Product Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex-1">
                        <h3 className="text-apple-xl font-bold text-neutral-900 truncate">
                          {item.name}
                        </h3>
                        <p className="text-apple-sm text-neutral-600 mt-1">
                          ₹{item.pricePerKg.toFixed(2)}/kg
                        </p>
                      </div>

                      <motion.button
                        onClick={() => removeFromCart(item.productId)}
                        className="p-2 rounded-full hover:bg-red-50 transition-colors"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <Trash2 className="w-5 h-5 text-red-500" />
                      </motion.button>
                    </div>

                    {/* Quantity Controls */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <motion.button
                          onClick={() => handleQuantityChange(item.productId, item.quantityKg - 1, item.maxAvailableKg)}
                          disabled={item.quantityKg <= 1}
                          className="w-10 h-10 rounded-full border-2 border-neutral-300 flex items-center justify-center text-neutral-700 font-bold hover:bg-neutral-100 transition-colors disabled:opacity-40"
                          whileTap={{ scale: 0.9 }}
                        >
                          <Minus className="w-4 h-4" />
                        </motion.button>

                        <span className="text-apple-xl font-bold text-neutral-900 w-16 text-center">
                          {item.quantityKg}
                        </span>

                        <motion.button
                          onClick={() => handleQuantityChange(item.productId, item.quantityKg + 1, item.maxAvailableKg)}
                          disabled={item.quantityKg >= (buyerType === "retail" ? Math.min(50, item.maxAvailableKg) : item.maxAvailableKg)}
                          className="w-10 h-10 rounded-full border-2 border-neutral-300 flex items-center justify-center text-neutral-700 font-bold hover:bg-neutral-100 transition-colors disabled:opacity-40"
                          whileTap={{ scale: 0.9 }}
                        >
                          <Plus className="w-4 h-4" />
                        </motion.button>

                        <span className="text-apple-sm text-neutral-600">kg</span>
                      </div>

                      <span className="text-apple-2xl font-bold text-neutral-900">
                        ₹{(item.pricePerKg * item.quantityKg).toFixed(2)}
                      </span>
                    </div>

                    <p className="text-apple-xs text-neutral-500 mt-3">
                      Max: {item.maxAvailableKg} kg
                      {buyerType === "retail" && " • Retail limit: 50 kg"}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Order Summary - Sticky */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-3xl p-8 shadow-apple-card-lg border border-neutral-200/40 sticky top-24 space-y-6"
            >
              <h2 className="text-apple-3xl font-bold text-neutral-900">Summary</h2>

              {/* Price Breakdown */}
              <div className="space-y-4 py-6 border-y border-neutral-200">
                <div className="flex justify-between text-apple-base text-neutral-700">
                  <span>Subtotal</span>
                  <span className="font-semibold">₹{total.toFixed(2)}</span>
                </div>

                <div className="flex justify-between text-apple-base text-neutral-700">
                  <span>Delivery</span>
                  <span className="font-semibold">
                    {deliveryFee === 0 ? <span className="text-emerald-600">FREE</span> : `₹${deliveryFee.toFixed(2)}`}
                  </span>
                </div>

                <div className="flex justify-between text-apple-base text-neutral-700">
                  <span>Platform Fee</span>
                  <span className="font-semibold">₹{platformFee.toFixed(2)}</span>
                </div>
              </div>

              {/* Total */}
              <div className="flex justify-between items-baseline">
                <span className="text-apple-base text-neutral-700">Total</span>
                <span className="text-apple-4xl font-bold text-neutral-900">
                  ₹{grandTotal.toFixed(2)}
                </span>
              </div>

              {/* Free Delivery Banner */}
              {deliveryFee > 0 && (
                <div className="bg-blue-50 rounded-2xl p-4">
                  <p className="text-apple-sm text-blue-700">
                    Add ₹{(500 - total).toFixed(2)} more for free delivery
                  </p>
                </div>
              )}

              {/* CTAs */}
              <div className="space-y-3 pt-4">
                <motion.button
                  onClick={() => navigate(getCheckoutRoute(buyerType))}
                  className="w-full btn-apple-primary text-apple-lg py-4 flex items-center justify-center gap-2"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span>Checkout</span>
                  <ArrowRight className="w-5 h-5" />
                </motion.button>

                <motion.button
                  onClick={() => navigate(getContinueShoppingRoute(buyerType))}
                  className="w-full px-6 py-4 rounded-full text-apple-base font-semibold text-neutral-700 hover:bg-neutral-100 transition-all duration-200"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Continue Shopping
                </motion.button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}

function EmptyCart({ navigate, buyerType }: { navigate: (path: string) => void; buyerType: BuyerType }) {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-md space-y-8"
      >
        <div className="w-32 h-32 mx-auto bg-neutral-100 rounded-full flex items-center justify-center">
          <ShoppingBag className="w-16 h-16 text-neutral-400" />
        </div>

        <div className="space-y-4">
          <h1 className="text-apple-5xl font-bold text-neutral-900 tracking-tight">
            Your cart is empty
          </h1>
          <p className="text-apple-lg text-neutral-600">
            Start adding fresh produce from local farms
          </p>
        </div>

        <motion.button
          onClick={() => navigate(getContinueShoppingRoute(buyerType))}
          className="btn-apple-primary text-apple-lg"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Browse Products
        </motion.button>
      </motion.div>
    </div>
  );
}
