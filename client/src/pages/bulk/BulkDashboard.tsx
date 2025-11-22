import { useLocation } from "wouter";
import { useBuyerType } from "@/hooks/useBuyerType";
import { useQuery } from "@tanstack/react-query";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Package,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Truck,
  AlertCircle,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";
import { CompactFuturisticChart } from "@/components/charts/FuturisticMicroChart";

/**
 * BulkDashboard - Enhanced Dashboard for bulk buyers
 * Shows KPIs, market analytics, top movers, and futuristic charts
 */
export default function BulkDashboard() {
  const [, setLocation] = useLocation();
  const { isBulk, isLoading } = useBuyerType();

  // Fetch all products for analytics
  const { data: products = [], isLoading: productsLoading } = useQuery({
    queryKey: ["/api/produce"],
    queryFn: async () => {
      const res = await fetch("/api/produce");
      if (!res.ok) throw new Error("Failed to fetch products");
      return res.json();
    },
  });

  // Redirect if not bulk buyer
  if (!isLoading && !isBulk) {
    setLocation("/home");
    return null;
  }

  // Calculate analytics
  const topRisers = products
    .filter((p: any) => parseFloat(p.percentChange || "0") > 0)
    .sort((a: any, b: any) => parseFloat(b.percentChange) - parseFloat(a.percentChange))
    .slice(0, 5);

  const topFallers = products
    .filter((p: any) => parseFloat(p.percentChange || "0") < 0)
    .sort((a: any, b: any) => parseFloat(a.percentChange) - parseFloat(b.percentChange))
    .slice(0, 5);

  const highVolatility = products
    .map((p: any) => ({
      ...p,
      volatility: Math.abs(parseFloat(p.percentChange || "0")),
    }))
    .sort((a: any, b: any) => b.volatility - a.volatility)
    .slice(0, 5);

  return (
    <div className="min-h-screen pt-20 pb-16 px-4 md:px-10 bg-neutral-50">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 mb-2">Market Dashboard</h1>
          <p className="text-slate-600">Real-time commodity analytics and insights</p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-white border-slate-200 p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-slate-600">Active Products</h3>
              <Package className="w-5 h-5 text-emerald-600" />
            </div>
            <p className="text-3xl font-bold text-slate-900">{products.length}</p>
            <p className="text-xs text-slate-500 mt-2">Available for bulk orders</p>
          </Card>

          <Card className="bg-white border-slate-200 p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-slate-600">Avg Price Change</h3>
              <TrendingUp className="w-5 h-5 text-emerald-600" />
            </div>
            <p className="text-3xl font-bold text-emerald-600">
              +{products.length > 0
                ? (products.reduce((sum: number, p: any) => sum + parseFloat(p.percentChange || "0"), 0) / products.length).toFixed(1)
                : "0.0"}%
            </p>
            <p className="text-xs text-slate-500 mt-2">Last 24 hours</p>
          </Card>

          <Card className="bg-white border-slate-200 p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-slate-600">Total Stock</h3>
              <Truck className="w-5 h-5 text-emerald-600" />
            </div>
            <p className="text-3xl font-bold text-slate-900">
              {products.reduce((sum: number, p: any) => sum + (p.quantityKg || 0), 0).toLocaleString()} kg
            </p>
            <p className="text-xs text-slate-500 mt-2">Across all products</p>
          </Card>

          <Card className="bg-white border-slate-200 p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-slate-600">Market Value</h3>
              <DollarSign className="w-5 h-5 text-emerald-600" />
            </div>
            <p className="text-3xl font-bold text-slate-900">
              ₹{(products.reduce((sum: number, p: any) => sum + (parseFloat(p.currentPrice || "0") * (p.quantityKg || 0)), 0) / 1000).toFixed(0)}K
            </p>
            <p className="text-xs text-slate-500 mt-2">Total inventory value</p>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Top Risers */}
          <Card className="bg-white border-slate-200 p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-6">
              <TrendingUp className="w-5 h-5 text-emerald-600" />
              <h2 className="text-xl font-bold text-slate-900">Top Gainers (24h)</h2>
            </div>
            {topRisers.length > 0 ? (
              <div className="space-y-4">
                {topRisers.map((product: any) => (
                  <ProductRow key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <EmptyState message="No gainers in the last 24 hours" />
            )}
          </Card>

          {/* Top Fallers */}
          <Card className="bg-white border-slate-200 p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-6">
              <TrendingDown className="w-5 h-5 text-red-600" />
              <h2 className="text-xl font-bold text-slate-900">Top Losers (24h)</h2>
            </div>
            {topFallers.length > 0 ? (
              <div className="space-y-4">
                {topFallers.map((product: any) => (
                  <ProductRow key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <EmptyState message="No losers in the last 24 hours" />
            )}
          </Card>
        </div>

        {/* High Volatility Products */}
        <Card className="bg-white border-slate-200 p-6 shadow-sm mb-8">
          <div className="flex items-center gap-2 mb-6">
            <AlertCircle className="w-5 h-5 text-amber-600" />
            <h2 className="text-xl font-bold text-slate-900">High Volatility Products</h2>
          </div>
          {highVolatility.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {highVolatility.map((product: any) => (
                <VolatilityCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <EmptyState message="No high volatility products detected" />
          )}
        </Card>

        {/* Quick Actions */}
        <Card className="bg-gradient-to-br from-emerald-50 to-white border-emerald-200 p-8 shadow-sm">
          <h2 className="text-xl font-bold text-slate-900 mb-6">Quick Actions</h2>
          <div className="flex flex-wrap gap-4">
            <Button
              onClick={() => setLocation("/bulk/marketplace")}
              className="bg-emerald-600 hover:bg-emerald-700"
            >
              Browse All Products
            </Button>
            <Button
              variant="outline"
              onClick={() => setLocation("/bulk/cart")}
            >
              View Cart
            </Button>
            <Button
              variant="outline"
              onClick={() => setLocation("/bulk/orders")}
            >
              Order History
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}

// Product row component with chart
function ProductRow({ product }: { product: any }) {
  const [priceHistory, setPriceHistory] = useState<number[]>([]);
  const percentChange = parseFloat(product.percentChange || "0");
  const isPositive = percentChange >= 0;

  useEffect(() => {
    const price = parseFloat(product.currentPrice) || 0;
    const history: number[] = [];
    const volatility = 0.02;
    const trend = percentChange / 100 / 12;

    for (let i = 0; i < 12; i++) {
      const randomFactor = 1 + (Math.random() - 0.5) * volatility;
      const trendFactor = 1 + trend * (12 - i);
      const historicalPrice = price * randomFactor * trendFactor;
      history.push(Number(historicalPrice.toFixed(2)));
    }

    setPriceHistory(history);
  }, [product, percentChange]);

  return (
    <div className="flex items-center gap-4 p-4 rounded-lg bg-neutral-50 hover:bg-neutral-100 transition-colors cursor-pointer">
      <div className="flex-1 min-w-0">
        <h3 className="text-sm font-semibold text-slate-900 truncate">{product.name}</h3>
        <p className="text-xs text-slate-600">₹{parseFloat(product.currentPrice).toFixed(2)}/kg</p>
      </div>
      <div className="w-24 h-10">
        {priceHistory.length > 0 && <CompactFuturisticChart data={priceHistory} />}
      </div>
      <div className={`flex items-center gap-1 font-bold text-sm ${isPositive ? 'text-emerald-600' : 'text-red-600'}`}>
        {isPositive ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
        {isPositive ? '+' : ''}{percentChange.toFixed(1)}%
      </div>
    </div>
  );
}

// Volatility card component
function VolatilityCard({ product }: { product: any }) {
  const [priceHistory, setPriceHistory] = useState<number[]>([]);
  const percentChange = parseFloat(product.percentChange || "0");
  const isPositive = percentChange >= 0;
  const volatility = Math.abs(percentChange);

  useEffect(() => {
    const price = parseFloat(product.currentPrice) || 0;
    const history: number[] = [];
    const vol = 0.03;
    const trend = percentChange / 100 / 12;

    for (let i = 0; i < 12; i++) {
      const randomFactor = 1 + (Math.random() - 0.5) * vol;
      const trendFactor = 1 + trend * (12 - i);
      const historicalPrice = price * randomFactor * trendFactor;
      history.push(Number(historicalPrice.toFixed(2)));
    }

    setPriceHistory(history);
  }, [product, percentChange]);

  return (
    <div className="p-4 rounded-lg border border-amber-200 bg-amber-50/50">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="text-sm font-semibold text-slate-900">{product.name}</h3>
          <p className="text-xs text-slate-600 mt-0.5">₹{parseFloat(product.currentPrice).toFixed(2)}/kg</p>
        </div>
        <div className="text-right">
          <p className="text-xs text-amber-700 font-semibold">Volatility</p>
          <p className="text-lg font-bold text-amber-700">{volatility.toFixed(1)}%</p>
        </div>
      </div>
      {priceHistory.length > 0 && (
        <div className="h-12">
          <CompactFuturisticChart data={priceHistory} />
        </div>
      )}
      <div className={`mt-2 text-xs font-semibold ${isPositive ? 'text-emerald-600' : 'text-red-600'}`}>
        {isPositive ? '+' : ''}{percentChange.toFixed(1)}% (24h)
      </div>
    </div>
  );
}

// Empty state component
function EmptyState({ message }: { message: string }) {
  return (
    <div className="text-center py-8">
      <AlertCircle className="w-12 h-12 text-slate-300 mx-auto mb-3" />
      <p className="text-sm text-slate-500">{message}</p>
    </div>
  );
}
