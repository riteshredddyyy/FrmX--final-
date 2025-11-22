import { ShoppingCart, User } from "lucide-react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { useAuth } from "@/hooks/useAuth";
import { useBuyerContext } from "@/context/BuyerContext";
import { useCart } from "@/context/CartContext";
import { useBulkCart } from "@/context/BulkCartContext";
import { BrandLogo } from "@/components/BrandLogo";

/**
 * Apple-Inspired Header
 * Ultra-clean, minimal, with glassmorphism backdrop blur
 * Inspired by apple.com navigation
 */
export function HeaderApple() {
  const [location, navigate] = useLocation();
  const { user, logout } = useAuth();
  const { buyerType } = useBuyerContext();
  const { itemCount: retailItemCount } = useCart();
  const { itemCount: bulkItemCount } = useBulkCart();

  const itemCount = buyerType === "bulk" ? bulkItemCount : retailItemCount;
  const cartUrl = buyerType === "bulk" ? "/bulk/cart" : "/cart";

  const handleLogoClick = (e: React.MouseEvent) => {
    e.preventDefault();

    if (!user) {
      navigate("/");
    } else if (buyerType === "bulk") {
      navigate("/bulk");
    } else {
      navigate("/home");
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Apple-style backdrop blur with subtle border */}
      <div
        className="border-b border-neutral-200/50"
        style={{
          backgroundColor: 'rgba(255, 255, 255, 0.72)',
          backdropFilter: 'saturate(180%) blur(20px)',
          WebkitBackdropFilter: 'saturate(180%) blur(20px)',
        }}
      >
        <div className="max-w-[980px] mx-auto px-6 h-14 flex items-center justify-between">
          {/* Logo */}
          <motion.a
            href="/"
            onClick={handleLogoClick}
            className="flex items-center"
            whileHover={{ opacity: 0.7 }}
            transition={{ duration: 0.2 }}
          >
            <BrandLogo size="lg" clickable={false} />
          </motion.a>

          {/* Navigation Links - Apple Style */}
          {!user && location === "/" && (
            <nav className="hidden md:flex items-center gap-8">
              {[
                { label: "Why FrmX", href: "#why-frmx" },
                { label: "Marketplace", href: "#marketplace" },
                { label: "Pricing", href: "#pricing" },
              ].map((link) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  className="text-apple-sm font-medium text-neutral-700 hover:text-neutral-900 transition-colors"
                  whileHover={{ opacity: 0.7 }}
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>
          )}

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            {/* Cart - For Buyers Only */}
            {user && user.role === "buyer" && (
              <motion.button
                onClick={() => navigate(cartUrl)}
                className="relative p-2 hover:bg-neutral-100/60 rounded-full transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <ShoppingCart className="w-5 h-5 text-neutral-700" />
                {itemCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 w-5 h-5 bg-emerald-500 text-white text-xs font-bold rounded-full flex items-center justify-center"
                  >
                    {itemCount}
                  </motion.span>
                )}
              </motion.button>
            )}

            {/* User Menu or Auth Buttons */}
            {user ? (
              <motion.button
                onClick={logout}
                className="p-2 hover:bg-neutral-100/60 rounded-full transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <User className="w-5 h-5 text-neutral-700" />
              </motion.button>
            ) : (
              <div className="flex items-center gap-2">
                <motion.button
                  onClick={() => navigate("/signin")}
                  className="px-4 py-1.5 text-apple-sm font-medium text-neutral-700 hover:text-neutral-900 transition-colors"
                  whileHover={{ opacity: 0.7 }}
                >
                  Sign In
                </motion.button>

                <motion.button
                  onClick={() => navigate("/get-started")}
                  className="px-4 py-1.5 bg-emerald-500 text-white text-apple-sm font-semibold rounded-full hover:brightness-110 transition-all"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Get Started
                </motion.button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
