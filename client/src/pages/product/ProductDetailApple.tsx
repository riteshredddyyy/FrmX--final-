import { useState, useEffect } from "react";
import { useParams, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, Star, MapPin, TrendingUp, TrendingDown } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import type { Produce } from "@shared/schema";
import { useBuyerType } from "@/hooks/useBuyerType";
import { resolveProductImage } from "@/lib/resolveProductImage";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/hooks/use-toast";
import { LargeFuturisticChart } from "@/components/charts/FuturisticMicroChart";
import { getContinueShoppingRoute } from "@/utils/routingUtils";

/**
 * Apple-Inspired Product Detail Page
 * Clean layout with large media, sticky buy bar, segmented info sections
 */
export default function ProductDetailApple() {
  const { id } = useParams();
  const [, setLocation] = useLocation();
  const { buyerType } = useBuyerType();
  const { addToCart } = useCart();
  const { toast } = useToast();

  const [quantity, setQuantity] = useState(1);
  const [selectedTab, setSelectedTab] = useState<'details' | 'reviews' | 'farm'>('details');
  const [priceHistory, setPriceHistory] = useState<number[]>([]);

  // Fetch product
  const { data: product, isLoading } = useQuery<Produce>({
    queryKey: ["/api/produce", id],
    enabled: !!id,
  });

  // Fetch or generate price history for chart
  useEffect(() => {
    if (!product) return;

    const price = Number(product.currentPrice) || 0;
    const percentChange = Number(product.percentChange) || 0;
    const isPositive = percentChange >= 0;

    // Generate realistic 24-hour price history
    const history: number[] = [];
    const volatility = 0.03; // 3% volatility
    const trend = percentChange / 100 / 24; // Distribute change over 24 hours

    for (let i = 0; i < 24; i++) {
      const randomFactor = 1 + (Math.random() - 0.5) * volatility;
      const trendFactor = 1 + trend * (24 - i);
      const historicalPrice = price * randomFactor * trendFactor;
      history.push(Number(historicalPrice.toFixed(2)));
    }

    setPriceHistory(history);
  }, [product]);

  if (isLoading) {
    return <LoadingSkeleton />;
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <p className="text-apple-lg text-neutral-500">Product not found</p>
      </div>
    );
  }

  const imageUrl = resolveProductImage(product.image);
  const price = Number(product.currentPrice) || 0;
  const percentChange = Number(product.percentChange) || 0;
  const isPositive = percentChange >= 0;
  const isAvailable = product.quantityKg > 0;

  const handleAddToCart = async () => {
    try {
      await addToCart({
        productId: Number(product.id),
        name: product.name,
        pricePerKg: price,
        quantityKg: quantity,
        maxAvailableKg: product.quantityKg,
        image: product.image,
      });
      setLocation("/cart");
    } catch (error) {
      console.error("Failed to add to cart:", error);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Clean Header - Fixed */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-2xl border-b border-neutral-200/50">
        <div className="max-w-7xl mx-auto px-8 h-16 flex items-center justify-between">
          <motion.button
            onClick={() => setLocation(getContinueShoppingRoute(buyerType))}
            className="flex items-center gap-2 text-neutral-700 hover:text-neutral-900 transition-colors"
            whileHover={{ x: -4 }}
          >
            <ChevronLeft className="w-5 h-5" />
            <span className="text-apple-base font-medium">Back</span>
          </motion.button>

          <motion.button
            onClick={handleAddToCart}
            disabled={!isAvailable}
            className="btn-apple-primary"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Buy
          </motion.button>
        </div>
      </header>

      {/* Main Content */}
      <div className="pt-16">
        {/* Hero Section - Large Media Block */}
        <div className="max-w-7xl mx-auto px-8 py-16 grid lg:grid-cols-2 gap-16 items-center">
          {/* Product Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
            className="relative aspect-square bg-gradient-to-br from-neutral-50 to-neutral-100 rounded-3xl overflow-hidden"
          >
            <img
              src={imageUrl}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </motion.div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1], delay: 0.1 }}
            className="space-y-8"
          >
            {/* Title */}
            <div className="space-y-4">
              <h1 className="text-apple-6xl font-bold text-neutral-900 tracking-tight">
                {product.name}
              </h1>
              <p className="text-apple-xl text-neutral-600 leading-relaxed">
                {product.description || "Fresh produce from local farms"}
              </p>
            </div>

            {/* Price */}
            <div className="space-y-2">
              <div className="flex items-baseline gap-3">
                <span className="text-6xl font-bold text-neutral-900 tracking-tight">
                  ₹{price.toFixed(0)}
                </span>
                <span className="text-apple-2xl text-neutral-500 font-medium">/kg</span>
              </div>

              {/* Price Trend */}
              <div className="flex items-center gap-2">
                {isPositive ? (
                  <TrendingUp className="w-5 h-5 text-emerald-500" />
                ) : (
                  <TrendingDown className="w-5 h-5 text-red-500" />
                )}
                <span className={`text-apple-base font-semibold ${isPositive ? 'text-emerald-600' : 'text-red-600'}`}>
                  {isPositive ? '+' : ''}{percentChange.toFixed(1)}% this week
                </span>
              </div>
            </div>

            {/* Futuristic Price Chart */}
            {priceHistory.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-gradient-to-br from-neutral-50 to-neutral-100 rounded-2xl p-6"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-apple-sm font-semibold text-neutral-700">
                    24h Price Movement
                  </span>
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full animate-pulse ${isPositive ? 'bg-emerald-400' : 'bg-red-400'}`} />
                    <span className="text-apple-xs text-neutral-500 font-semibold uppercase tracking-wider">
                      Live
                    </span>
                  </div>
                </div>
                <LargeFuturisticChart data={priceHistory} />
              </motion.div>
            )}

            {/* Availability */}
            <div className="flex items-center gap-3 py-4 border-y border-neutral-200">
              <div className={`w-2.5 h-2.5 rounded-full ${isAvailable ? 'bg-emerald-500' : 'bg-neutral-400'}`} />
              <span className="text-apple-base font-medium text-neutral-700">
                {isAvailable ? `${product.quantityKg} kg in stock` : 'Out of stock'}
              </span>
            </div>

            {/* Quantity Selector - Clean, Minimal */}
            {isAvailable && (
              <div className="space-y-4">
                <label className="text-apple-base font-semibold text-neutral-900">Quantity</label>
                <div className="flex items-center gap-4">
                  <motion.button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-12 h-12 rounded-full border-2 border-neutral-300 flex items-center justify-center text-neutral-700 font-bold hover:bg-neutral-100 transition-colors"
                    whileTap={{ scale: 0.95 }}
                  >
                    −
                  </motion.button>

                  <span className="text-apple-4xl font-bold text-neutral-900 w-24 text-center">
                    {quantity}
                  </span>

                  <motion.button
                    onClick={() => setQuantity(Math.min(product.quantityKg, quantity + 1))}
                    className="w-12 h-12 rounded-full border-2 border-neutral-300 flex items-center justify-center text-neutral-700 font-bold hover:bg-neutral-100 transition-colors"
                    whileTap={{ scale: 0.95 }}
                  >
                    +
                  </motion.button>

                  <span className="text-apple-base text-neutral-600">kg</span>
                </div>
              </div>
            )}

            {/* CTAs */}
            <div className="space-y-3 pt-4">
              <motion.button
                onClick={handleAddToCart}
                disabled={!isAvailable}
                className="w-full btn-apple-primary text-apple-lg py-4"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Add to Cart
              </motion.button>

              <motion.button
                className="w-full px-8 py-4 rounded-full text-apple-lg font-semibold text-emerald-600 hover:bg-emerald-50 transition-all duration-200"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Add to Favorites
              </motion.button>
            </div>
          </motion.div>
        </div>

        {/* Segmented Information Sections - Apple Style */}
        <div className="max-w-7xl mx-auto px-8 py-24 space-y-24">
          {/* Tab Navigation */}
          <div className="flex justify-center">
            <div className="inline-flex bg-neutral-100 rounded-full p-1">
              {(['details', 'reviews', 'farm'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setSelectedTab(tab)}
                  className={`px-8 py-2.5 rounded-full text-apple-base font-semibold transition-all duration-200 ${
                    selectedTab === tab
                      ? 'bg-white text-neutral-900 shadow-apple-sm'
                      : 'text-neutral-600 hover:text-neutral-900'
                  }`}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Tab Content */}
          <AnimatePresence mode="wait">
            {selectedTab === 'details' && (
              <motion.div
                key="details"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-16"
              >
                <div className="grid md:grid-cols-2 gap-16">
                  <div className="space-y-4">
                    <h3 className="text-apple-4xl font-bold text-neutral-900">Premium Quality</h3>
                    <p className="text-apple-lg text-neutral-600 leading-relaxed">
                      Sourced directly from local farms, ensuring maximum freshness and quality for your table.
                    </p>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-apple-4xl font-bold text-neutral-900">Farm Fresh</h3>
                    <p className="text-apple-lg text-neutral-600 leading-relaxed">
                      Harvested at peak ripeness and delivered to you within 24-48 hours.
                    </p>
                  </div>
                </div>
              </motion.div>
            )}

            {selectedTab === 'reviews' && (
              <motion.div
                key="reviews"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-8"
              >
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-6 h-6 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <span className="text-apple-2xl font-bold text-neutral-900">4.8 out of 5</span>
                </div>
                <p className="text-apple-lg text-neutral-600">Based on 127 reviews</p>
              </motion.div>
            )}

            {selectedTab === 'farm' && (
              <motion.div
                key="farm"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-8"
              >
                <h3 className="text-apple-4xl font-bold text-neutral-900">About the Farm</h3>
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-neutral-500" />
                  <span className="text-apple-lg text-neutral-600">Maharashtra, India</span>
                </div>
                <p className="text-apple-lg text-neutral-600 leading-relaxed max-w-3xl">
                  Our partnered farms follow sustainable and organic farming practices, ensuring the highest quality produce while caring for the environment.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

function LoadingSkeleton() {
  return (
    <div className="min-h-screen bg-white pt-16">
      <div className="max-w-7xl mx-auto px-8 py-16 grid lg:grid-cols-2 gap-16">
        <div className="aspect-square bg-neutral-100 rounded-3xl animate-pulse" />
        <div className="space-y-8">
          <div className="h-16 bg-neutral-100 rounded-2xl animate-pulse" />
          <div className="h-32 bg-neutral-100 rounded-2xl animate-pulse" />
          <div className="h-24 bg-neutral-100 rounded-2xl animate-pulse" />
        </div>
      </div>
    </div>
  );
}
