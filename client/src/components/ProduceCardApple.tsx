import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import type { Produce } from "@shared/schema";
import { resolveProductImage } from "@/lib/resolveProductImage";
import { CompactFuturisticChart } from "@/components/charts/FuturisticMicroChart";

interface ProduceCardAppleProps {
  produce: Produce;
  onQuickView?: (product: Produce) => void;
}

/**
 * Apple-Inspired Product Card
 * Clean, minimal, premium aesthetic matching Apple Store product cards
 */
export function ProduceCardApple({ produce, onQuickView }: ProduceCardAppleProps) {
  const [priceHistory, setPriceHistory] = useState<number[]>([]);

  const imageUrl = resolveProductImage(produce.image);
  const price = Number(produce.currentPrice) || 0;
  const isAvailable = (produce?.quantityKg ?? 0) > 0;
  const percentChange = Number(produce?.percentChange ?? 0);
  const isPositive = percentChange >= 0;

  // Generate price history for chart
  useEffect(() => {
    const history: number[] = [];
    const volatility = 0.02; // 2% volatility
    const trend = percentChange / 100 / 12; // Distribute over 12 data points

    for (let i = 0; i < 12; i++) {
      const randomFactor = 1 + (Math.random() - 0.5) * volatility;
      const trendFactor = 1 + trend * (12 - i);
      const historicalPrice = price * randomFactor * trendFactor;
      history.push(Number(historicalPrice.toFixed(2)));
    }

    setPriceHistory(history);
  }, [price, percentChange]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
      whileHover={{ y: -4 }}
      className="group"
    >
      <Link href={`/produce/${produce.id}`}>
        <div className="bg-white rounded-3xl overflow-hidden shadow-apple-card border border-neutral-200/30 transition-all duration-300 hover:shadow-apple-card-hover cursor-pointer">
          {/* Image Section - Large, Centered, Clean */}
          <div className="relative aspect-square bg-gradient-to-br from-neutral-50 to-neutral-100 overflow-hidden">
            <motion.img
              src={imageUrl}
              alt={produce.name}
              className="w-full h-full object-cover"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
            />

            {/* Availability Badge - Top Right */}
            {!isAvailable && (
              <div className="absolute top-4 right-4 px-3 py-1.5 bg-neutral-900/80 backdrop-blur-md rounded-full">
                <span className="text-xs font-semibold text-white">Out of Stock</span>
              </div>
            )}

            {/* Trending Badge - Top Left */}
            {isPositive && percentChange > 2 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="absolute top-4 left-4 px-3 py-1.5 bg-emerald-500 rounded-full"
              >
                <span className="text-xs font-semibold text-white">Trending</span>
              </motion.div>
            )}
          </div>

          {/* Content Section - Apple-style Spacing */}
          <div className="p-6 space-y-3">
            {/* Title - Large, Bold, Clean */}
            <h3 className="text-apple-2xl font-bold text-neutral-900 tracking-tight line-clamp-1">
              {produce.name}
            </h3>

            {/* Description - Muted, Small */}
            <p className="text-apple-sm text-neutral-600 line-clamp-2 leading-relaxed">
              {produce.description || "Fresh produce from local farms"}
            </p>

            {/* Price Block - Prominent */}
            <div className="pt-2 space-y-1">
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-bold text-neutral-900 tracking-tight">
                  ₹{price.toFixed(0)}
                </span>
                <span className="text-apple-base text-neutral-500 font-medium">/kg</span>
              </div>

              {/* Stock Info - Tiny, Muted */}
              {isAvailable && (
                <p className="text-apple-xs text-neutral-500">
                  {produce.quantityKg} kg available
                </p>
              )}
            </div>

            {/* Futuristic Chart - TradingView Style */}
            {isAvailable && priceHistory.length > 0 && (
              <div className="pt-3">
                <div className="bg-gradient-to-br from-neutral-50 to-neutral-100 rounded-xl p-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-semibold text-neutral-600 uppercase tracking-wider">
                      Price Trend
                    </span>
                    <span className={`text-apple-xs font-semibold ${isPositive ? 'text-emerald-600' : 'text-red-600'}`}>
                      {isPositive ? '+' : ''}{percentChange.toFixed(1)}%
                    </span>
                  </div>
                  <CompactFuturisticChart data={priceHistory} />
                </div>
              </div>
            )}

            {/* CTA Buttons - Apple Store Style */}
            <div className="pt-4 space-y-2">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full btn-apple-primary text-apple-base"
              >
                Buy
              </motion.button>

              {onQuickView && (
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={(e) => {
                    e.preventDefault();
                    onQuickView(produce);
                  }}
                  className="w-full px-6 py-3 rounded-full text-apple-base font-semibold text-emerald-600 hover:bg-emerald-50 transition-all duration-200"
                >
                  Learn more
                </motion.button>
              )}
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
