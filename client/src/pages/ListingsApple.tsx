import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { Search, SlidersHorizontal } from "lucide-react";
import type { Produce } from "@shared/schema";
import { ProduceCardApple } from "@/components/ProduceCardApple";

/**
 * Apple-Inspired Listings/Marketplace Page
 * Clean grid layout, minimal filters, smooth animations
 * Inspired by Apple Store product browsing
 */
export default function ListingsApple() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [showFilters, setShowFilters] = useState(false);

  // Fetch products
  const { data: products = [], isLoading } = useQuery<Produce[]>({
    queryKey: ["/api/produce"],
  });

  // Filter products
  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "all" || product.name.toLowerCase().includes(selectedCategory);
    return matchesSearch && matchesCategory;
  });

  const categories = [
    { id: "all", label: "All Products" },
    { id: "tomato", label: "Tomatoes" },
    { id: "potato", label: "Potatoes" },
    { id: "onion", label: "Onions" },
    { id: "carrot", label: "Carrots" },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="bg-gradient-to-b from-neutral-50 to-white border-b border-neutral-200">
        <div className="max-w-[980px] mx-auto px-8 pt-24 pb-16 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-apple-7xl font-bold text-neutral-900 tracking-tight mb-6"
          >
            Fresh from the Farm
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-apple-2xl text-neutral-600 max-w-2xl mx-auto"
          >
            Premium produce sourced directly from local farms. Farm-fresh quality, delivered to your door.
          </motion.p>

          {/* Search Bar - Apple Style */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-12 max-w-2xl mx-auto"
          >
            <div className="relative">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search fresh produce"
                className="w-full pl-14 pr-6 py-4 rounded-full bg-neutral-100 border-2 border-transparent focus:border-emerald-500 focus:bg-white focus:outline-none transition-all text-apple-lg text-neutral-900 placeholder:text-neutral-500"
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="sticky top-14 z-40 bg-white/80 backdrop-blur-2xl border-b border-neutral-200/50">
        <div className="max-w-[980px] mx-auto px-8 py-4">
          <div className="flex items-center justify-between gap-4">
            {/* Category Pills */}
            <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide">
              {categories.map((category) => (
                <motion.button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-5 py-2 rounded-full text-apple-sm font-semibold whitespace-nowrap transition-all ${
                    selectedCategory === category.id
                      ? 'bg-neutral-900 text-white'
                      : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {category.label}
                </motion.button>
              ))}
            </div>

            {/* Filters Button */}
            <motion.button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-neutral-100 hover:bg-neutral-200 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <SlidersHorizontal className="w-4 h-4 text-neutral-700" />
              <span className="text-apple-sm font-semibold text-neutral-700">Filters</span>
            </motion.button>
          </div>

          {/* Results Count */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-apple-sm text-neutral-600 mt-3"
          >
            {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}
          </motion.p>
        </div>
      </div>

      {/* Products Grid */}
      <div className="max-w-[1200px] mx-auto px-8 py-16">
        {isLoading ? (
          <ProductGridSkeleton />
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCategory + searchQuery}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: index * 0.05,
                    duration: 0.4,
                    ease: [0.23, 1, 0.32, 1],
                  }}
                >
                  <ProduceCardApple produce={product} />
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        )}

        {/* Empty State */}
        {!isLoading && filteredProducts.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-24"
          >
            <h3 className="text-apple-4xl font-bold text-neutral-900 mb-4">No products found</h3>
            <p className="text-apple-lg text-neutral-600">Try adjusting your search or filters</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}

function ProductGridSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {[...Array(6)].map((_, i) => (
        <div key={i} className="space-y-4">
          <div className="aspect-square bg-neutral-100 rounded-3xl animate-pulse" />
          <div className="space-y-3 p-6">
            <div className="h-8 bg-neutral-100 rounded-xl animate-pulse" />
            <div className="h-4 bg-neutral-100 rounded-xl animate-pulse w-3/4" />
            <div className="h-12 bg-neutral-100 rounded-xl animate-pulse" />
          </div>
        </div>
      ))}
    </div>
  );
}
