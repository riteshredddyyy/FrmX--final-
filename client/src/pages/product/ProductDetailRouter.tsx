import { useEffect } from "react";
import { useLocation } from "wouter";
import { useBuyerType } from "@/hooks/useBuyerType";
import { Skeleton } from "@/components/ui/skeleton";
import ProductDetailApple from "./ProductDetailApple";
import { getRedirectForBuyerType } from "@/utils/routingUtils";
import { useAuth } from "@/hooks/useAuth";

/**
 * ProductDetailRouter
 *
 * Intelligent router that:
 * - Waits for buyer type to load
 * - Redirects bulk buyers to bulk product page
 * - Redirects retail buyers to retail product page
 * - Prevents redirect loops
 * - Uses Apple-style product detail for retail
 */
export default function ProductDetailRouter() {
  const { buyerType, isLoading: buyerTypeLoading } = useBuyerType();
  const { user } = useAuth();
  const [location, navigate] = useLocation();

  // Handle routing logic once buyer type is loaded
  useEffect(() => {
    if (buyerTypeLoading) return; // Wait for buyer type to load

    const redirect = getRedirectForBuyerType(
      location,
      buyerType,
      !!user
    );

    if (redirect && redirect !== location) {
      navigate(redirect, { replace: true });
    }
  }, [location, buyerType, buyerTypeLoading, user, navigate]);

  // Show loading state while buyer type is being determined
  if (buyerTypeLoading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="space-y-4 w-full max-w-md px-4">
          <Skeleton className="h-64 w-full rounded-3xl" />
          <Skeleton className="h-12 w-full rounded-2xl" />
          <Skeleton className="h-12 w-full rounded-2xl" />
        </div>
      </div>
    );
  }

  // Check if we need to redirect
  const redirect = getRedirectForBuyerType(location, buyerType, !!user);
  if (redirect && redirect !== location) {
    // Show loading while redirecting
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="space-y-4 w-full max-w-md px-4">
          <Skeleton className="h-64 w-full rounded-3xl" />
          <Skeleton className="h-12 w-full rounded-2xl" />
          <Skeleton className="h-12 w-full rounded-2xl" />
        </div>
      </div>
    );
  }

  // Only render retail product detail if we're on the right route for retail buyers
  // Bulk buyers should have been redirected to /bulk/product/:id by now
  return <ProductDetailApple />;
}
