import { motion } from "framer-motion";
import { Check, ShoppingCart, Heart, Star, TrendingUp } from "lucide-react";

/**
 * Apple Design System Showcase
 * Visual reference for all Apple-inspired components and styles
 * Navigate to /showcase to view
 */
export default function AppleDesignShowcase() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-neutral-900 text-white">
        <div className="max-w-[980px] mx-auto px-8 py-16 text-center">
          <h1 className="text-apple-6xl font-bold tracking-tight mb-4">
            FrmX Apple Design System
          </h1>
          <p className="text-apple-xl text-neutral-300">
            Complete component library and design tokens
          </p>
        </div>
      </div>

      <div className="max-w-[980px] mx-auto px-8 py-24 space-y-32">
        {/* Typography Section */}
        <Section title="Typography" id="typography">
          <div className="space-y-8">
            <div>
              <Label>Display Sizes</Label>
              <div className="space-y-4">
                <div className="text-apple-7xl font-bold text-neutral-900 tracking-tight">
                  Extra Large (72px)
                </div>
                <div className="text-apple-6xl font-bold text-neutral-900 tracking-tight">
                  Large Hero (60px)
                </div>
                <div className="text-apple-5xl font-bold text-neutral-900 tracking-tight">
                  Hero Heading (48px)
                </div>
                <div className="text-apple-4xl font-bold text-neutral-900">
                  Page Heading (36px)
                </div>
                <div className="text-apple-3xl font-bold text-neutral-900">
                  Card Heading (30px)
                </div>
                <div className="text-apple-2xl font-bold text-neutral-900">
                  Section Title (24px)
                </div>
              </div>
            </div>

            <div>
              <Label>Body Sizes</Label>
              <div className="space-y-4">
                <div className="text-apple-xl text-neutral-600">
                  Subheading (20px) - Clear, readable, perfect for descriptions
                </div>
                <div className="text-apple-lg text-neutral-600">
                  Large Body (18px) - Comfortable reading size for marketing content
                </div>
                <div className="text-apple-base text-neutral-600">
                  Base Body (16px) - Standard body text for most content
                </div>
                <div className="text-apple-sm text-neutral-600">
                  Small Text (14px) - Secondary information and labels
                </div>
                <div className="text-apple-xs text-neutral-500">
                  Caption (12px) - Tiny labels and metadata
                </div>
              </div>
            </div>
          </div>
        </Section>

        {/* Buttons Section */}
        <Section title="Buttons" id="buttons">
          <div className="space-y-6">
            <div>
              <Label>Primary Button</Label>
              <motion.button
                className="btn-apple-primary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Buy Now
              </motion.button>
              <Code>className="btn-apple-primary"</Code>
            </div>

            <div>
              <Label>Secondary Button</Label>
              <motion.button
                className="btn-apple-secondary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Learn More
              </motion.button>
              <Code>className="btn-apple-secondary"</Code>
            </div>

            <div>
              <Label>Ghost Button</Label>
              <motion.button
                className="btn-apple-ghost"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Cancel
              </motion.button>
              <Code>className="btn-apple-ghost"</Code>
            </div>

            <div>
              <Label>With Icons</Label>
              <div className="flex gap-4">
                <motion.button
                  className="btn-apple-primary flex items-center gap-2"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <ShoppingCart className="w-5 h-5" />
                  <span>Add to Cart</span>
                </motion.button>

                <motion.button
                  className="btn-apple-secondary flex items-center gap-2"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Heart className="w-5 h-5" />
                  <span>Favorite</span>
                </motion.button>
              </div>
            </div>
          </div>
        </Section>

        {/* Cards Section */}
        <Section title="Cards" id="cards">
          <div className="space-y-8">
            <div>
              <Label>Standard Card</Label>
              <div className="card-apple">
                <h3 className="text-apple-2xl font-bold text-neutral-900 mb-4">
                  Card Title
                </h3>
                <p className="text-apple-base text-neutral-600">
                  This is a standard Apple-style card with soft shadows, rounded corners,
                  and clean spacing. Perfect for content sections.
                </p>
              </div>
              <Code>className="card-apple"</Code>
            </div>

            <div>
              <Label>Product Card</Label>
              <div className="card-apple-product max-w-sm">
                <div className="aspect-square bg-gradient-to-br from-neutral-50 to-neutral-100 mb-6" />
                <div className="p-6 space-y-4">
                  <h3 className="text-apple-2xl font-bold text-neutral-900">
                    Product Name
                  </h3>
                  <p className="text-apple-sm text-neutral-600">
                    Fresh, premium quality produce
                  </p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-bold text-neutral-900">₹120</span>
                    <span className="text-apple-base text-neutral-500">/kg</span>
                  </div>
                  <button className="btn-apple-primary w-full">Buy</button>
                </div>
              </div>
              <Code>className="card-apple-product"</Code>
            </div>
          </div>
        </Section>

        {/* Inputs Section */}
        <Section title="Form Inputs" id="inputs">
          <div className="space-y-6">
            <div>
              <Label>Text Input</Label>
              <input
                type="text"
                placeholder="Enter your name"
                className="w-full px-4 py-3 rounded-xl border-2 border-neutral-300 focus:border-emerald-500 focus:outline-none transition-colors text-apple-base"
              />
              <Code>rounded-xl border-2 focus:border-emerald-500</Code>
            </div>

            <div>
              <Label>Search Input</Label>
              <div className="relative">
                <input
                  type="search"
                  placeholder="Search products"
                  className="w-full pl-12 pr-6 py-4 rounded-full bg-neutral-100 border-2 border-transparent focus:border-emerald-500 focus:bg-white focus:outline-none transition-colors text-apple-base"
                />
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400">
                  🔍
                </div>
              </div>
              <Code>rounded-full bg-neutral-100 focus:bg-white</Code>
            </div>
          </div>
        </Section>

        {/* Pills & Tags Section */}
        <Section title="Pills & Tags" id="pills">
          <div className="space-y-6">
            <div>
              <Label>Category Pills</Label>
              <div className="flex flex-wrap gap-3">
                <button className="px-5 py-2 rounded-full bg-neutral-900 text-white text-apple-sm font-semibold">
                  All Products
                </button>
                <button className="px-5 py-2 rounded-full bg-neutral-100 text-neutral-700 text-apple-sm font-semibold hover:bg-neutral-200 transition-colors">
                  Vegetables
                </button>
                <button className="px-5 py-2 rounded-full bg-neutral-100 text-neutral-700 text-apple-sm font-semibold hover:bg-neutral-200 transition-colors">
                  Fruits
                </button>
              </div>
            </div>

            <div>
              <Label>Status Badges</Label>
              <div className="flex flex-wrap gap-3">
                <span className="px-3 py-1.5 rounded-full bg-emerald-100 text-emerald-700 text-apple-xs font-semibold">
                  In Stock
                </span>
                <span className="px-3 py-1.5 rounded-full bg-red-100 text-red-700 text-apple-xs font-semibold">
                  Out of Stock
                </span>
                <span className="px-3 py-1.5 rounded-full bg-blue-100 text-blue-700 text-apple-xs font-semibold">
                  Trending
                </span>
              </div>
            </div>
          </div>
        </Section>

        {/* Shadows Section */}
        <Section title="Shadows & Elevation" id="shadows">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            <ShadowCard name="XS" className="shadow-apple-xs" />
            <ShadowCard name="SM" className="shadow-apple-sm" />
            <ShadowCard name="MD" className="shadow-apple-md" />
            <ShadowCard name="Card" className="shadow-apple-card" />
            <ShadowCard name="Card Hover" className="shadow-apple-card-hover" />
            <ShadowCard name="Button" className="shadow-apple-button" />
          </div>
        </Section>

        {/* Colors Section */}
        <Section title="Color Palette" id="colors">
          <div className="space-y-8">
            <div>
              <Label>Neutrals</Label>
              <div className="grid grid-cols-5 gap-4">
                <ColorSwatch color="#fafafa" name="N-50" />
                <ColorSwatch color="#f5f5f5" name="N-100" />
                <ColorSwatch color="#e5e5e5" name="N-200" />
                <ColorSwatch color="#a3a3a3" name="N-400" />
                <ColorSwatch color="#737373" name="N-500" />
                <ColorSwatch color="#525252" name="N-600" dark />
                <ColorSwatch color="#404040" name="N-700" dark />
                <ColorSwatch color="#262626" name="N-800" dark />
                <ColorSwatch color="#171717" name="N-900" dark />
              </div>
            </div>

            <div>
              <Label>Accents</Label>
              <div className="grid grid-cols-4 gap-4">
                <ColorSwatch color="#10b981" name="Emerald" dark />
                <ColorSwatch color="#3b82f6" name="Blue" dark />
                <ColorSwatch color="#ef4444" name="Red" dark />
                <ColorSwatch color="#f59e0b" name="Amber" dark />
              </div>
            </div>
          </div>
        </Section>

        {/* Icons Section */}
        <Section title="Icons & Graphics" id="icons">
          <div className="space-y-6">
            <div>
              <Label>Icon Sizes</Label>
              <div className="flex items-center gap-8">
                <div className="text-center">
                  <Star className="w-4 h-4 mx-auto mb-2 text-neutral-700" />
                  <span className="text-apple-xs text-neutral-600">16px</span>
                </div>
                <div className="text-center">
                  <Star className="w-5 h-5 mx-auto mb-2 text-neutral-700" />
                  <span className="text-apple-xs text-neutral-600">20px</span>
                </div>
                <div className="text-center">
                  <Star className="w-6 h-6 mx-auto mb-2 text-neutral-700" />
                  <span className="text-apple-xs text-neutral-600">24px</span>
                </div>
                <div className="text-center">
                  <Star className="w-8 h-8 mx-auto mb-2 text-neutral-700" />
                  <span className="text-apple-xs text-neutral-600">32px</span>
                </div>
              </div>
            </div>

            <div>
              <Label>Icon with Background</Label>
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
                  <Check className="w-6 h-6 text-emerald-600" />
                </div>
                <div className="w-12 h-12 bg-neutral-900 rounded-full flex items-center justify-center">
                  <Star className="w-6 h-6 text-white" />
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </div>
          </div>
        </Section>

        {/* Animation Examples */}
        <Section title="Animations" id="animations">
          <div className="space-y-8">
            <div>
              <Label>Hover Scale</Label>
              <motion.div
                className="card-apple w-48 h-48 flex items-center justify-center cursor-pointer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="text-apple-base font-semibold text-neutral-700">
                  Hover me
                </span>
              </motion.div>
              <Code>whileHover={`{{ scale: 1.05 }}`}</Code>
            </div>

            <div>
              <Label>Fade In & Slide Up</Label>
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
                className="card-apple"
              >
                <p className="text-apple-base text-neutral-600">
                  This card fades in and slides up smoothly
                </p>
              </motion.div>
            </div>
          </div>
        </Section>
      </div>
    </div>
  );
}

// Helper Components

function Section({ title, id, children }: { title: string; id: string; children: React.ReactNode }) {
  return (
    <section id={id}>
      <h2 className="text-apple-5xl font-bold text-neutral-900 tracking-tight mb-12">
        {title}
      </h2>
      {children}
    </section>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="text-apple-xl font-bold text-neutral-900 mb-4">
      {children}
    </h3>
  );
}

function Code({ children }: { children: React.ReactNode }) {
  return (
    <code className="block mt-3 px-4 py-2 bg-neutral-100 rounded-lg text-apple-sm font-mono text-neutral-700">
      {children}
    </code>
  );
}

function ShadowCard({ name, className }: { name: string; className: string }) {
  return (
    <div className={`bg-white p-6 rounded-2xl ${className}`}>
      <p className="text-apple-sm font-semibold text-neutral-700">{name}</p>
    </div>
  );
}

function ColorSwatch({ color, name, dark }: { color: string; name: string; dark?: boolean }) {
  return (
    <div className="text-center">
      <div
        className="w-full aspect-square rounded-xl mb-2"
        style={{ backgroundColor: color }}
      />
      <p className={`text-apple-xs font-semibold ${dark ? 'text-neutral-900' : 'text-neutral-600'}`}>
        {name}
      </p>
      <p className="text-apple-xs text-neutral-500 font-mono">{color}</p>
    </div>
  );
}
