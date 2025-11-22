import { BuyerType } from "@/context/BuyerContext";

/**
 * Routing Utilities for Buyer-Type Separation
 * Ensures proper navigation based on buyer type (bulk vs retail)
 */

export const ROUTES = {
  // Public routes
  LANDING: "/",
  SIGNIN: "/signin",
  SIGNUP: "/get-started",

  // Retail buyer routes
  RETAIL_HOME: "/home",
  RETAIL_LISTINGS: "/listings",
  RETAIL_PRODUCT_DETAIL: (id: string) => `/produce/${id}`,
  RETAIL_CART: "/cart",
  RETAIL_CHECKOUT: "/checkout",
  RETAIL_ORDERS: "/orders",
  RETAIL_ORDER_DETAIL: (id: string) => `/orders/${id}`,

  // Bulk buyer routes
  BULK_HOME: "/bulk",
  BULK_MARKETPLACE: "/bulk/marketplace",
  BULK_PRODUCT_DETAIL: (id: string) => `/bulk/product/${id}`,
  BULK_CART: "/bulk/cart",
  BULK_CHECKOUT: "/bulk/checkout",
  BULK_DASHBOARD: "/bulk/dashboard",
  BULK_ORDERS: "/bulk/orders",

  // Admin routes
  ADMIN_DASHBOARD: "/admin",
  ADMIN_ORDERS: "/admin/orders",
  ADMIN_FARMERS: "/admin/farmers",
  ADMIN_BUYERS: "/admin/buyers",
  ADMIN_INVENTORY: "/admin/inventory",

  // Farmer routes
  FARMER_DASHBOARD: "/farmer",
  FARMER_LISTINGS: "/farmer/listings",
  FARMER_ORDERS: "/farmer/orders",
  FARMER_ANALYTICS: "/farmer/analytics",
} as const;

/**
 * Get the correct home route based on buyer type
 */
export function getHomeRoute(buyerType: BuyerType | null): string {
  if (buyerType === "bulk") {
    return ROUTES.BULK_HOME;
  }
  return ROUTES.RETAIL_HOME;
}

/**
 * Get the correct listings route based on buyer type
 */
export function getListingsRoute(buyerType: BuyerType | null): string {
  if (buyerType === "bulk") {
    return ROUTES.BULK_MARKETPLACE;
  }
  return ROUTES.RETAIL_LISTINGS;
}

/**
 * Get the correct product detail route based on buyer type
 */
export function getProductDetailRoute(productId: string, buyerType: BuyerType | null): string {
  if (buyerType === "bulk") {
    return ROUTES.BULK_PRODUCT_DETAIL(productId);
  }
  return ROUTES.RETAIL_PRODUCT_DETAIL(productId);
}

/**
 * Get the correct cart route based on buyer type
 */
export function getCartRoute(buyerType: BuyerType | null): string {
  if (buyerType === "bulk") {
    return ROUTES.BULK_CART;
  }
  return ROUTES.RETAIL_CART;
}

/**
 * Get the correct checkout route based on buyer type
 */
export function getCheckoutRoute(buyerType: BuyerType | null): string {
  if (buyerType === "bulk") {
    return ROUTES.BULK_CHECKOUT;
  }
  return ROUTES.RETAIL_CHECKOUT;
}

/**
 * Check if a route is retail-only
 */
export function isRetailOnlyRoute(path: string): boolean {
  const retailRoutes = [
    "/home",
    "/listings",
    "/cart",
    "/checkout",
    "/produce/",
  ];
  return retailRoutes.some(route => path.startsWith(route));
}

/**
 * Check if a route is bulk-only
 */
export function isBulkOnlyRoute(path: string): boolean {
  return path.startsWith("/bulk");
}

/**
 * Check if a route is public (accessible without login)
 */
export function isPublicRoute(path: string): boolean {
  const publicRoutes = [
    "/",
    "/signin",
    "/get-started",
    "/signup",
  ];
  return publicRoutes.includes(path);
}

/**
 * Check if a route is admin-only
 */
export function isAdminRoute(path: string): boolean {
  return path.startsWith("/admin");
}

/**
 * Check if a route is farmer-only
 */
export function isFarmerRoute(path: string): boolean {
  return path.startsWith("/farmer");
}

/**
 * Redirect user to appropriate route based on their buyer type
 */
export function getRedirectForBuyerType(
  currentPath: string,
  buyerType: BuyerType | null,
  isLoggedIn: boolean
): string | null {
  // Not logged in - redirect to landing if not on public route
  if (!isLoggedIn && !isPublicRoute(currentPath)) {
    return ROUTES.LANDING;
  }

  // Logged in on landing page - redirect to home
  if (isLoggedIn && currentPath === ROUTES.LANDING) {
    return getHomeRoute(buyerType);
  }

  // Bulk buyer on retail route - redirect to bulk equivalent
  if (buyerType === "bulk" && isRetailOnlyRoute(currentPath)) {
    if (currentPath.startsWith("/produce/")) {
      const id = currentPath.split("/")[2];
      return ROUTES.BULK_PRODUCT_DETAIL(id);
    }
    if (currentPath === "/cart") return ROUTES.BULK_CART;
    if (currentPath === "/checkout") return ROUTES.BULK_CHECKOUT;
    if (currentPath === "/listings") return ROUTES.BULK_MARKETPLACE;
    return ROUTES.BULK_HOME;
  }

  // Retail buyer on bulk route - redirect to retail equivalent
  if (buyerType === "retail" && isBulkOnlyRoute(currentPath)) {
    if (currentPath.startsWith("/bulk/product/")) {
      const id = currentPath.split("/")[3];
      return ROUTES.RETAIL_PRODUCT_DETAIL(id);
    }
    if (currentPath === "/bulk/cart") return ROUTES.RETAIL_CART;
    if (currentPath === "/bulk/checkout") return ROUTES.RETAIL_CHECKOUT;
    if (currentPath === "/bulk/marketplace") return ROUTES.RETAIL_LISTINGS;
    return ROUTES.RETAIL_HOME;
  }

  // No redirect needed
  return null;
}

/**
 * Get Continue Shopping route based on buyer type
 */
export function getContinueShoppingRoute(buyerType: BuyerType | null): string {
  return getListingsRoute(buyerType);
}
