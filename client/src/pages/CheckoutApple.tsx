import { useState } from "react";
import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { Lock, Check, CreditCard, Truck } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useBuyerContext } from "@/context/BuyerContext";
import { useToast } from "@/hooks/use-toast";
import { resolveProductImage } from "@/lib/resolveProductImage";

/**
 * Apple-Inspired Checkout Page
 * Clean forms, clear sections, minimal distraction
 * Inspired by Apple Pay checkout flow
 */
export default function CheckoutApple() {
  const [, navigate] = useLocation();
  const { items, total, checkout } = useCart();
  const { buyerType } = useBuyerContext();
  const { toast } = useToast();

  const [isProcessing, setIsProcessing] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    addressLine1: "",
    addressLine2: "",
    city: "",
    state: "",
    pincode: "",
    paymentMethod: "cod",
  });

  const deliveryFee = total > 500 ? 0 : 50;
  const platformFee = total * 0.02;
  const grandTotal = total + deliveryFee + platformFee;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.fullName || !formData.phone || !formData.addressLine1 || !formData.city) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields",
        variant: "destructive",
      });
      return;
    }

    setIsProcessing(true);

    try {
      const address = {
        fullName: formData.fullName,
        phone: formData.phone,
        addressLine1: formData.addressLine1,
        addressLine2: formData.addressLine2,
        city: formData.city,
        state: formData.state,
        pincode: formData.pincode,
      };

      const paymentInfo = {
        method: formData.paymentMethod,
      };

      const { orderId } = await checkout(address, paymentInfo);

      toast({
        title: "Order Placed!",
        description: `Your order #${orderId} has been confirmed`,
      });

      navigate(`/orders/${orderId}`);
    } catch (error: any) {
      toast({
        title: "Checkout Failed",
        description: error.message || "Please try again",
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const updateField = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Header */}
      <div className="bg-white border-b border-neutral-200">
        <div className="max-w-6xl mx-auto px-8 py-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center">
              <Lock className="w-5 h-5 text-emerald-600" />
            </div>
            <div>
              <h1 className="text-apple-5xl font-bold text-neutral-900 tracking-tight">Checkout</h1>
              <p className="text-apple-sm text-neutral-600">Secure checkout • 256-bit SSL encryption</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <form onSubmit={handleSubmit}>
        <div className="max-w-6xl mx-auto px-8 py-12">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Form Sections */}
            <div className="lg:col-span-2 space-y-6">
              {/* Contact Information */}
              <motion.section
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-3xl p-8 shadow-apple-card border border-neutral-200/40"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center text-white font-bold">
                    1
                  </div>
                  <h2 className="text-apple-3xl font-bold text-neutral-900">Contact</h2>
                </div>

                <div className="space-y-4">
                  <AppleInput
                    label="Full Name"
                    value={formData.fullName}
                    onChange={(v) => updateField('fullName', v)}
                    required
                  />
                  <div className="grid md:grid-cols-2 gap-4">
                    <AppleInput
                      label="Email"
                      type="email"
                      value={formData.email}
                      onChange={(v) => updateField('email', v)}
                    />
                    <AppleInput
                      label="Phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(v) => updateField('phone', v)}
                      required
                    />
                  </div>
                </div>
              </motion.section>

              {/* Delivery Address */}
              <motion.section
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-white rounded-3xl p-8 shadow-apple-card border border-neutral-200/40"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center">
                    <Truck className="w-4 h-4 text-white" />
                  </div>
                  <h2 className="text-apple-3xl font-bold text-neutral-900">Delivery</h2>
                </div>

                <div className="space-y-4">
                  <AppleInput
                    label="Address Line 1"
                    value={formData.addressLine1}
                    onChange={(v) => updateField('addressLine1', v)}
                    required
                  />
                  <AppleInput
                    label="Address Line 2"
                    value={formData.addressLine2}
                    onChange={(v) => updateField('addressLine2', v)}
                    placeholder="Apartment, suite, etc. (optional)"
                  />
                  <div className="grid md:grid-cols-3 gap-4">
                    <AppleInput
                      label="City"
                      value={formData.city}
                      onChange={(v) => updateField('city', v)}
                      required
                    />
                    <AppleInput
                      label="State"
                      value={formData.state}
                      onChange={(v) => updateField('state', v)}
                      required
                    />
                    <AppleInput
                      label="PIN Code"
                      value={formData.pincode}
                      onChange={(v) => updateField('pincode', v)}
                      required
                    />
                  </div>
                </div>
              </motion.section>

              {/* Payment Method */}
              <motion.section
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-white rounded-3xl p-8 shadow-apple-card border border-neutral-200/40"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center">
                    <CreditCard className="w-4 h-4 text-white" />
                  </div>
                  <h2 className="text-apple-3xl font-bold text-neutral-900">Payment</h2>
                </div>

                <div className="space-y-3">
                  <PaymentOption
                    id="cod"
                    label="Cash on Delivery"
                    selected={formData.paymentMethod === "cod"}
                    onSelect={() => updateField('paymentMethod', 'cod')}
                  />
                  <PaymentOption
                    id="card"
                    label="Credit/Debit Card"
                    selected={formData.paymentMethod === "card"}
                    onSelect={() => updateField('paymentMethod', 'card')}
                  />
                  <PaymentOption
                    id="upi"
                    label="UPI"
                    selected={formData.paymentMethod === "upi"}
                    onSelect={() => updateField('paymentMethod', 'upi')}
                  />
                </div>
              </motion.section>
            </div>

            {/* Order Summary - Sticky */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-white rounded-3xl p-8 shadow-apple-card-lg border border-neutral-200/40 sticky top-24 space-y-6"
              >
                <h2 className="text-apple-3xl font-bold text-neutral-900">Order Summary</h2>

                {/* Items */}
                <div className="space-y-3 max-h-64 overflow-y-auto">
                  {items.map((item) => (
                    <div key={item.productId} className="flex gap-3">
                      <div className="w-16 h-16 bg-neutral-100 rounded-xl overflow-hidden flex-shrink-0">
                        <img
                          src={resolveProductImage(item.image)}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-apple-sm font-semibold text-neutral-900 truncate">
                          {item.name}
                        </p>
                        <p className="text-apple-xs text-neutral-600">
                          {item.quantityKg} kg × ₹{item.pricePerKg.toFixed(2)}
                        </p>
                      </div>
                      <span className="text-apple-sm font-semibold text-neutral-900">
                        ₹{(item.pricePerKg * item.quantityKg).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Price Breakdown */}
                <div className="space-y-3 py-6 border-y border-neutral-200">
                  <div className="flex justify-between text-apple-base">
                    <span className="text-neutral-700">Subtotal</span>
                    <span className="font-semibold text-neutral-900">₹{total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-apple-base">
                    <span className="text-neutral-700">Delivery</span>
                    <span className="font-semibold">
                      {deliveryFee === 0 ? (
                        <span className="text-emerald-600">FREE</span>
                      ) : (
                        `₹${deliveryFee.toFixed(2)}`
                      )}
                    </span>
                  </div>
                  <div className="flex justify-between text-apple-base">
                    <span className="text-neutral-700">Platform Fee</span>
                    <span className="font-semibold text-neutral-900">₹{platformFee.toFixed(2)}</span>
                  </div>
                </div>

                {/* Total */}
                <div className="flex justify-between items-baseline">
                  <span className="text-apple-lg text-neutral-700">Total</span>
                  <span className="text-apple-4xl font-bold text-neutral-900">
                    ₹{grandTotal.toFixed(2)}
                  </span>
                </div>

                {/* Place Order Button */}
                <motion.button
                  type="submit"
                  disabled={isProcessing}
                  className="w-full btn-apple-primary text-apple-lg py-4 flex items-center justify-center gap-2 disabled:opacity-50"
                  whileHover={{ scale: isProcessing ? 1 : 1.02 }}
                  whileTap={{ scale: isProcessing ? 1 : 0.98 }}
                >
                  {isProcessing ? (
                    "Processing..."
                  ) : (
                    <>
                      <Check className="w-5 h-5" />
                      <span>Place Order</span>
                    </>
                  )}
                </motion.button>
              </motion.div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}

// Apple-style Input Component
interface AppleInputProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  required?: boolean;
  placeholder?: string;
}

function AppleInput({ label, value, onChange, type = "text", required, placeholder }: AppleInputProps) {
  return (
    <div className="space-y-2">
      <label className="text-apple-sm font-semibold text-neutral-900">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        placeholder={placeholder}
        className="w-full px-4 py-3 rounded-xl border-2 border-neutral-300 focus:border-emerald-500 focus:outline-none transition-colors text-apple-base text-neutral-900 placeholder:text-neutral-400"
      />
    </div>
  );
}

// Payment Option Component
interface PaymentOptionProps {
  id: string;
  label: string;
  selected: boolean;
  onSelect: () => void;
}

function PaymentOption({ id, label, selected, onSelect }: PaymentOptionProps) {
  return (
    <motion.button
      type="button"
      onClick={onSelect}
      className={`w-full p-4 rounded-2xl border-2 transition-all text-left ${
        selected
          ? 'border-emerald-500 bg-emerald-50/50'
          : 'border-neutral-300 hover:border-neutral-400'
      }`}
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.99 }}
    >
      <div className="flex items-center justify-between">
        <span className="text-apple-base font-semibold text-neutral-900">{label}</span>
        <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
          selected ? 'border-emerald-500 bg-emerald-500' : 'border-neutral-300'
        }`}>
          {selected && <Check className="w-4 h-4 text-white" />}
        </div>
      </div>
    </motion.button>
  );
}
