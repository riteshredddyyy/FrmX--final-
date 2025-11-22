# FrmX Apple-Inspired Design System

## Overview

This document outlines the Apple-inspired design system for FrmX, transforming the platform into a premium, clean, modern marketplace with the polish and attention to detail found on apple.com.

---

## Table of Contents

1. [Design Principles](#design-principles)
2. [Color System](#color-system)
3. [Typography](#typography)
4. [Spacing & Layout](#spacing--layout)
5. [Components](#components)
6. [Shadows & Elevation](#shadows--elevation)
7. [Animations](#animations)
8. [Usage Guide](#usage-guide)

---

## Design Principles

### 1. Minimalism
- Remove unnecessary elements
- Focus on essential content
- Generous white space
- Clean, uncluttered layouts

### 2. Premium Quality
- High-quality imagery
- Crisp typography
- Subtle shadows
- Refined micro-interactions

### 3. User-Centric
- Clear hierarchy
- Intuitive navigation
- Smooth transitions
- Accessible design

### 4. Consistency
- Unified color palette
- Consistent spacing
- Predictable interactions
- Cohesive experience

---

## Color System

### Primary Palette

```css
/* Neutral Colors (Primary) */
--neutral-50: #fafafa
--neutral-100: #f5f5f5
--neutral-200: #e5e5e5
--neutral-300: #d4d4d4
--neutral-400: #a3a3a3
--neutral-500: #737373
--neutral-600: #525252
--neutral-700: #404040
--neutral-800: #262626
--neutral-900: #171717

/* Accent Colors */
--emerald-50: #ecfdf5
--emerald-500: #10b981
--emerald-600: #059669
```

### Usage Guidelines

- **Backgrounds**: Use white (#ffffff) or neutral-50 for main backgrounds
- **Text**: neutral-900 for primary text, neutral-600 for secondary
- **Borders**: neutral-200/40 for subtle borders
- **Accents**: emerald-500 for CTAs and highlights

---

## Typography

### Font Family

```css
font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", Inter, system-ui, sans-serif;
```

### Type Scale (Apple-style)

| Size | Tailwind Class | Use Case | Font Size | Line Height | Letter Spacing |
|------|---------------|----------|-----------|-------------|----------------|
| XS | `text-apple-xs` | Captions, small labels | 12px | 16px | 0.01em |
| SM | `text-apple-sm` | Body text (small) | 14px | 20px | 0 |
| Base | `text-apple-base` | Body text | 16px | 24px | 0 |
| LG | `text-apple-lg` | Large body | 18px | 28px | -0.01em |
| XL | `text-apple-xl` | Subheadings | 20px | 28px | -0.01em |
| 2XL | `text-apple-2xl` | Section titles | 24px | 32px | -0.02em |
| 3XL | `text-apple-3xl` | Card headings | 30px | 36px | -0.02em |
| 4XL | `text-apple-4xl` | Page headings | 36px | 40px | -0.03em |
| 5XL | `text-apple-5xl` | Hero headings | 48px | 48px | -0.03em |
| 6XL | `text-apple-6xl` | Large hero | 60px | 60px | -0.04em |
| 7XL | `text-apple-7xl` | Extra large | 72px | 72px | -0.04em |

### Font Weights

- **Regular (400)**: Body text
- **Medium (500)**: Emphasized text
- **Semibold (600)**: Subheadings
- **Bold (700)**: Headings

### Examples

```tsx
{/* Page Title */}
<h1 className="text-apple-6xl font-bold text-neutral-900 tracking-tight">
  Fresh from the Farm
</h1>

{/* Section Heading */}
<h2 className="text-apple-4xl font-bold text-neutral-900">
  Premium Quality
</h2>

{/* Body Text */}
<p className="text-apple-lg text-neutral-600 leading-relaxed">
  Sourced directly from local farms
</p>

{/* Caption */}
<span className="text-apple-xs text-neutral-500">
  12 items available
</span>
```

---

## Spacing & Layout

### Spacing Scale

```css
/* Additional Apple-style spacing */
--spacing-18: 4.5rem  /* 72px */
--spacing-22: 5.5rem  /* 88px */
--spacing-26: 6.5rem  /* 104px */
--spacing-30: 7.5rem  /* 120px */
```

### Layout Guidelines

**Maximum Content Width**: 980px - 1200px for main content
**Side Padding**: 32px (8 in Tailwind)
**Section Spacing**: 96px - 160px vertical (24-40 in Tailwind)

### Container Examples

```tsx
{/* Standard Container */}
<div className="max-w-[980px] mx-auto px-8">
  {/* Content */}
</div>

{/* Wide Container */}
<div className="max-w-[1200px] mx-auto px-8">
  {/* Content */}
</div>

{/* Full Width Section with Padding */}
<section className="py-24 px-8">
  {/* Content */}
</section>
```

---

## Components

### Buttons

#### Primary Button (Apple-style)
```tsx
<button className="btn-apple-primary">
  Buy Now
</button>
```

**Styles**:
- Background: Linear gradient emerald-500 to emerald-600
- Padding: 32px horizontal, 14px vertical
- Border radius: Full (rounded-full)
- Font: Semibold, 16px
- Shadow: apple-button
- Hover: Brightness 110%, scale 1.05
- Active: Scale 0.98

#### Secondary Button
```tsx
<button className="btn-apple-secondary">
  Learn More
</button>
```

**Styles**:
- Background: White
- Border: 1px neutral-300
- Same padding/radius as primary
- Hover: Background neutral-50

#### Ghost Button
```tsx
<button className="btn-apple-ghost">
  Cancel
</button>
```

**Styles**:
- Transparent background
- No border
- Hover: Background neutral-100/60

### Cards

#### Product Card
```tsx
<div className="card-apple-product">
  {/* Content */}
</div>
```

**Styles**:
- Background: White
- Border radius: 24px (rounded-3xl)
- Shadow: apple-card
- Border: neutral-200/30
- Hover: Shadow apple-card-hover, translate-y -4px

#### Standard Card
```tsx
<div className="card-apple">
  {/* Content */}
</div>
```

**Styles**:
- Background: White
- Border radius: 24px
- Padding: 32px
- Shadow: apple-card
- Border: neutral-200/40

#### Large Card
```tsx
<div className="card-apple-lg">
  {/* Content */}
</div>
```

**Styles**:
- Same as standard but padding: 48px

### Input Fields

```tsx
<input
  type="text"
  className="w-full px-4 py-3 rounded-xl border-2 border-neutral-300 focus:border-emerald-500 focus:outline-none transition-colors text-apple-base"
/>
```

**Styles**:
- Padding: 16px horizontal, 12px vertical
- Border: 2px neutral-300
- Border radius: 12px (rounded-xl)
- Focus: Border emerald-500
- Transition: 200ms

### Navigation Pills

```tsx
<button className="px-5 py-2 rounded-full text-apple-sm font-semibold bg-neutral-900 text-white">
  All Products
</button>
```

---

## Shadows & Elevation

### Apple Shadow Scale

| Name | Class | Use Case | Value |
|------|-------|----------|-------|
| Extra Small | `shadow-apple-xs` | Subtle lift | 0 1px 2px rgba(0,0,0,0.03) |
| Small | `shadow-apple-sm` | Cards at rest | 0 2px 8px rgba(0,0,0,0.04) |
| Medium | `shadow-apple-md` | Elevated cards | 0 4px 12px rgba(0,0,0,0.06) |
| Large | `shadow-apple-lg` | Modals | 0 8px 24px rgba(0,0,0,0.08) |
| Card | `shadow-apple-card` | Product cards | 0 2px 12px rgba(0,0,0,0.05) |
| Card Hover | `shadow-apple-card-hover` | Card on hover | 0 8px 24px rgba(0,0,0,0.08) |
| Button | `shadow-apple-button` | CTA buttons | 0 2px 8px rgba(0,0,0,0.08) |

### Usage

```tsx
{/* Resting state */}
<div className="shadow-apple-card hover:shadow-apple-card-hover transition-shadow">

{/* Button */}
<button className="shadow-apple-button hover:shadow-apple-button-hover">
```

---

## Animations

### Easing Functions

```css
/* Apple-style smooth easing */
transition-timing-function: cubic-bezier(0.23, 1, 0.32, 1);
```

### Common Animations

#### Fade In & Slide Up
```tsx
<motion.div
  initial={{ opacity: 0, y: 40 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
>
```

#### Hover Scale
```tsx
<motion.button
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
  transition={{ duration: 0.2 }}
>
```

#### Staggered List
```tsx
{items.map((item, index) => (
  <motion.div
    key={item.id}
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: index * 0.05, duration: 0.4 }}
  >
))}
```

### Animation Guidelines

- **Duration**: 200-600ms
- **Easing**: cubic-bezier(0.23, 1, 0.32, 1)
- **Stagger**: 50ms delay between items
- **Hover**: 200ms transitions
- **Scale**: 1.02-1.05 for hover, 0.95-0.98 for press

---

## Usage Guide

### 1. Getting Started

All new Apple-style components are available in:
- `/client/src/components/ProduceCardApple.tsx`
- `/client/src/components/HeaderApple.tsx`
- `/client/src/pages/product/ProductDetailApple.tsx`
- `/client/src/pages/CartApple.tsx`
- `/client/src/pages/CheckoutApple.tsx`
- `/client/src/pages/ListingsApple.tsx`

### 2. Using Tailwind Classes

```tsx
// Use Apple-prefixed utilities
<div className="card-apple shadow-apple-card">
  <h2 className="text-apple-4xl font-bold text-neutral-900">Title</h2>
  <p className="text-apple-base text-neutral-600">Description</p>
  <button className="btn-apple-primary">Buy Now</button>
</div>
```

### 3. Glassmorphism Header

```tsx
<header
  style={{
    backgroundColor: 'rgba(255, 255, 255, 0.72)',
    backdropFilter: 'saturate(180%) blur(20px)',
    WebkitBackdropFilter: 'saturate(180%) blur(20px)',
  }}
  className="border-b border-neutral-200/50"
>
```

### 4. Product Grid Layout

```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
  {products.map(product => (
    <ProduceCardApple key={product.id} produce={product} />
  ))}
</div>
```

### 5. Spacing Best Practices

```tsx
{/* Section spacing */}
<section className="py-24 px-8">

{/* Card spacing */}
<div className="space-y-6">

{/* Inline spacing */}
<div className="flex items-center gap-4">
```

---

## Component Checklist

### ✅ Completed Components

- [x] Product Card (Apple-style)
- [x] Product Detail Page
- [x] Cart Page
- [x] Checkout Page
- [x] Header Navigation
- [x] Listings/Marketplace Page
- [x] Input Fields
- [x] Buttons (Primary, Secondary, Ghost)
- [x] Payment Options
- [x] Category Pills

### 📋 Design Tokens

- [x] Typography scale
- [x] Color palette
- [x] Spacing scale
- [x] Shadow system
- [x] Border radius
- [x] Animation presets

---

## Migration Guide

### Replacing Existing Components

1. **Product Cards**: Replace `<ProduceCard>` with `<ProduceCardApple>`
2. **Header**: Replace `<Header>` with `<HeaderApple>`
3. **Pages**: Use the new Apple-style pages:
   - `ProductDetailApple.tsx` instead of `ProductDetailRetail.tsx`
   - `CartApple.tsx` instead of `CartNew.tsx`
   - `CheckoutApple.tsx` instead of `CheckoutNew.tsx`
   - `ListingsApple.tsx` instead of `Listings.tsx`

### Updating Routes

```tsx
// In your router configuration
import ProductDetailApple from "@/pages/product/ProductDetailApple";
import CartApple from "@/pages/CartApple";
import CheckoutApple from "@/pages/CheckoutApple";
import ListingsApple from "@/pages/ListingsApple";

// Update routes
<Route path="/produce/:id" component={ProductDetailApple} />
<Route path="/cart" component={CartApple} />
<Route path="/checkout" component={CheckoutApple} />
<Route path="/listings" component={ListingsApple} />
```

---

## Examples

### Full Page Example

```tsx
export default function ApplePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="bg-gradient-to-b from-neutral-50 to-white">
        <div className="max-w-[980px] mx-auto px-8 pt-24 pb-16 text-center">
          <h1 className="text-apple-7xl font-bold text-neutral-900 tracking-tight mb-6">
            Fresh from the Farm
          </h1>
          <p className="text-apple-2xl text-neutral-600 max-w-2xl mx-auto">
            Premium produce sourced directly from local farms
          </p>
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-[1200px] mx-auto px-8 py-24">
        <div className="grid grid-cols-3 gap-8">
          {products.map(product => (
            <ProduceCardApple key={product.id} produce={product} />
          ))}
        </div>
      </div>
    </div>
  );
}
```

---

## Resources

- [Apple Design Resources](https://developer.apple.com/design/resources/)
- [SF Pro Font](https://developer.apple.com/fonts/)
- [Apple Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/)

---

## Support

For questions or issues with the Apple-inspired design system:
1. Review this documentation
2. Check existing component implementations
3. Refer to Tailwind config for available utilities

---

**Version**: 1.0.0
**Last Updated**: 2025-11-22
**Author**: FrmX Design Team
