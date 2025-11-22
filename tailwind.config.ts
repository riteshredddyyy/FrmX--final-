import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./client/index.html", "./client/src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      // ========================================================================
      // BRAND COLORS - FrmX Green-Tech SaaS Design System
      // ========================================================================
      colors: {
        // FrmX Brand Colors
        "frmx-green": "#10B981",
        "frmx-green-dark": "#064E3B",
        "frmx-green-light": "#34D399",
        
        // Slate Neutrals (High-contrast, data-focused)
        slate: {
          50: "#F8FAFC",
          100: "#F1F5F9",
          200: "#E2E8F0",
          300: "#CBD5E1",
          400: "#94A3B8",
          500: "#64748B",
          600: "#475569",
          700: "#334155",
          800: "#1E293B",
          900: "#0F172A",
        },
        
        // Status colors (Bold, confident)
        success: "#10B981",
        warning: "#F59E0B",
        error: "#EF4444",
        info: "#3B82F6",
        
        // Background System
        "bg-main": "#FFFFFF",      /* Main content white */
        "bg-panel": "#F7F8F9",     /* Sidebar/panel light gray */
        "bg-hover": "#F5F5F5",     /* Hover states */
        
        // Border System
        "border-default": "#E4E4E7",  /* Primary borders (Zinc 200) */
        "border-light": "#F4F4F5",    /* Lighter borders */
        
        // Legacy HSL colors (for compatibility)
        background: "hsl(var(--background) / <alpha-value>)",
        foreground: "hsl(var(--foreground) / <alpha-value>)",
        border: "hsl(var(--border) / <alpha-value>)",
        input: "hsl(var(--input) / <alpha-value>)",
        card: {
          DEFAULT: "hsl(var(--card) / <alpha-value>)",
          foreground: "hsl(var(--card-foreground) / <alpha-value>)",
          border: "hsl(var(--card-border) / <alpha-value>)",
        },
        popover: {
          DEFAULT: "hsl(var(--popover) / <alpha-value>)",
          foreground: "hsl(var(--popover-foreground) / <alpha-value>)",
          border: "hsl(var(--popover-border) / <alpha-value>)",
        },
        primary: {
          DEFAULT: "hsl(var(--primary) / <alpha-value>)",
          foreground: "hsl(var(--primary-foreground) / <alpha-value>)",
          border: "var(--primary-border)",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary) / <alpha-value>)",
          foreground: "hsl(var(--secondary-foreground) / <alpha-value>)",
          border: "var(--secondary-border)",
        },
        muted: {
          DEFAULT: "hsl(var(--muted) / <alpha-value>)",
          foreground: "hsl(var(--muted-foreground) / <alpha-value>)",
          border: "var(--muted-border)",
        },
        accent: {
          DEFAULT: "hsl(var(--accent) / <alpha-value>)",
          foreground: "hsl(var(--accent-foreground) / <alpha-value>)",
          border: "var(--accent-border)",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive) / <alpha-value>)",
          foreground: "hsl(var(--destructive-foreground) / <alpha-value>)",
          border: "var(--destructive-border)",
        },
        ring: "hsl(var(--ring) / <alpha-value>)",
        chart: {
          "1": "hsl(var(--chart-1) / <alpha-value>)",
          "2": "hsl(var(--chart-2) / <alpha-value>)",
          "3": "hsl(var(--chart-3) / <alpha-value>)",
          "4": "hsl(var(--chart-4) / <alpha-value>)",
          "5": "hsl(var(--chart-5) / <alpha-value>)",
        },
        sidebar: {
          ring: "hsl(var(--sidebar-ring) / <alpha-value>)",
          DEFAULT: "hsl(var(--sidebar) / <alpha-value>)",
          foreground: "hsl(var(--sidebar-foreground) / <alpha-value>)",
          border: "hsl(var(--sidebar-border) / <alpha-value>)",
        },
        "sidebar-primary": {
          DEFAULT: "hsl(var(--sidebar-primary) / <alpha-value>)",
          foreground: "hsl(var(--sidebar-primary-foreground) / <alpha-value>)",
          border: "var(--sidebar-primary-border)",
        },
        "sidebar-accent": {
          DEFAULT: "hsl(var(--sidebar-accent) / <alpha-value>)",
          foreground: "hsl(var(--sidebar-accent-foreground) / <alpha-value>)",
          border: "var(--sidebar-accent-border)"
        },
        status: {
          online: "rgb(34 197 94)",
          away: "rgb(245 158 11)",
          busy: "rgb(239 68 68)",
          offline: "rgb(156 163 175)",
        },
      },

      // ========================================================================
      // BOX SHADOW - Apple-style: Soft, Minimal, Ultra-clean
      // ========================================================================
      boxShadow: {
        // Apple-style subtle shadows (very light, barely visible)
        "apple-xs": "0 1px 2px 0 rgba(0, 0, 0, 0.03)",
        "apple-sm": "0 2px 8px 0 rgba(0, 0, 0, 0.04)",
        "apple-md": "0 4px 12px 0 rgba(0, 0, 0, 0.06)",
        "apple-lg": "0 8px 24px 0 rgba(0, 0, 0, 0.08)",
        "apple-xl": "0 12px 32px 0 rgba(0, 0, 0, 0.1)",
        "apple-2xl": "0 20px 48px 0 rgba(0, 0, 0, 0.12)",

        // Apple card shadows (crisp, minimal elevation)
        "apple-card": "0 2px 12px 0 rgba(0, 0, 0, 0.05), 0 1px 3px 0 rgba(0, 0, 0, 0.03)",
        "apple-card-hover": "0 8px 24px 0 rgba(0, 0, 0, 0.08), 0 2px 6px 0 rgba(0, 0, 0, 0.04)",
        "apple-card-lg": "0 12px 32px 0 rgba(0, 0, 0, 0.1), 0 4px 8px 0 rgba(0, 0, 0, 0.05)",

        // Apple button shadows
        "apple-button": "0 2px 8px 0 rgba(0, 0, 0, 0.08)",
        "apple-button-hover": "0 4px 16px 0 rgba(0, 0, 0, 0.12)",

        // Soft glows (Apple-style accents)
        "apple-glow": "0 0 32px rgba(0, 0, 0, 0.08)",
        "apple-glow-green": "0 0 32px rgba(16, 185, 129, 0.12)",

        "none": "none",
      },

      // ========================================================================
      // BACKGROUND IMAGES - Soft radial gradients & glows
      // ========================================================================
      backgroundImage: {
        // Soft backgrounds
        "gradient-soft-white": "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
        "gradient-soft-gray": "linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)",
        
        // Premium radial gradients with soft haze
        "radial-glow-green-topright": 
          "radial-gradient(circle at 80% 20%, rgba(76, 175, 80, 0.08) 0%, rgba(76, 175, 80, 0.02) 35%, transparent 70%)",
        "radial-glow-blue-bottomleft": 
          "radial-gradient(circle at 15% 85%, rgba(59, 130, 246, 0.08) 0%, rgba(59, 130, 246, 0.02) 35%, transparent 70%)",
        "radial-glow-green-bottom": 
          "radial-gradient(circle at 50% 100%, rgba(76, 175, 80, 0.06) 0%, rgba(76, 175, 80, 0.01) 40%, transparent 80%)",
        
        // Combined soft glows
        "gradient-hero": 
          "radial-gradient(circle at 80% 20%, rgba(76, 175, 80, 0.08) 0%, transparent 50%), radial-gradient(circle at 15% 85%, rgba(59, 130, 246, 0.06) 0%, transparent 60%)",
        "gradient-section": 
          "radial-gradient(circle at 50% -10%, rgba(76, 175, 80, 0.04) 0%, transparent 60%)",
        
        // Button gradients
        "gradient-button-primary": 
          "linear-gradient(135deg, #1B8A4E 0%, #4CAF50 100%)",
        "gradient-button-primary-hover": 
          "linear-gradient(135deg, #155a3f 0%, #1B8A4E 100%)",
        
        // Radial gradient utility for premium glows
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
      },

      // ========================================================================
      // ANIMATIONS - Subtle, purposeful, premium
      // ========================================================================
      animation: {
        "fade-in": "fadeIn 0.6s ease-out",
        "fade-up": "fadeUp 0.6s ease-out",
        "fade-down": "fadeDown 0.6s ease-out",
        "fade-left": "fadeLeft 0.6s ease-out",
        "fade-right": "fadeRight 0.6s ease-out",
        "slide-up": "slideUp 0.6s ease-out",
        "slide-down": "slideDown 0.6s ease-out",
        "scale-in": "scaleIn 0.6s ease-out",
        "scale-up": "scaleUp 0.3s ease-out",
        "glow-pulse": "glowPulse 8s ease-in-out infinite",
        "float": "float 6s ease-in-out infinite",
        "breathe": "breathe 4s ease-in-out infinite",
        "shimmer": "shimmer 2s ease-in-out infinite",
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },

      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeDown: {
          "0%": { opacity: "0", transform: "translateY(-20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeLeft: {
          "0%": { opacity: "0", transform: "translateX(20px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        fadeRight: {
          "0%": { opacity: "0", transform: "translateX(-20px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        slideUp: {
          "0%": { transform: "translateY(40px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        slideDown: {
          "0%": { transform: "translateY(-40px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        scaleIn: {
          "0%": { transform: "scale(0.95)", opacity: "0" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
        scaleUp: {
          "0%": { transform: "scale(1)" },
          "100%": { transform: "scale(1.05)" },
        },
        glowPulse: {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "0.8" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        breathe: {
          "0%, 100%": { transform: "scale(1)", opacity: "1" },
          "50%": { transform: "scale(1.05)", opacity: "0.8" },
        },
        shimmer: {
          "0%, 100%": { backgroundPosition: "200% center" },
          "50%": { backgroundPosition: "-200% center" },
        },
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },

      // ========================================================================
      // TRANSITION TIMING - Premium easing
      // ========================================================================
      transitionTimingFunction: {
        "premium": "cubic-bezier(0.23, 1, 0.82, 1)",
        "smooth": "cubic-bezier(0.4, 0, 0.2, 1)",
        "bounce": "cubic-bezier(0.68, -0.55, 0.265, 1.55)",
      },

      // ========================================================================
      // APPLE-INSPIRED SPACING SCALE
      // ========================================================================
      spacing: {
        '18': '4.5rem',   // 72px
        '22': '5.5rem',   // 88px
        '26': '6.5rem',   // 104px
        '30': '7.5rem',   // 120px
        '34': '8.5rem',   // 136px
        '38': '9.5rem',   // 152px
      },

      // ========================================================================
      // APPLE-STYLE TYPOGRAPHY (SF Pro inspired)
      // ========================================================================
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', '"SF Pro Display"', '"SF Pro Text"', 'Inter', 'system-ui', 'sans-serif'],
        heading: ['-apple-system', 'BlinkMacSystemFont', '"SF Pro Display"', 'Inter', 'system-ui', 'sans-serif'],
        body: ['-apple-system', 'BlinkMacSystemFont', '"SF Pro Text"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"SF Mono"', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },

      // Apple-style font sizes
      fontSize: {
        'apple-xs': ['0.75rem', { lineHeight: '1rem', letterSpacing: '0.01em' }],      // 12px
        'apple-sm': ['0.875rem', { lineHeight: '1.25rem', letterSpacing: '0' }],        // 14px
        'apple-base': ['1rem', { lineHeight: '1.5rem', letterSpacing: '0' }],           // 16px
        'apple-lg': ['1.125rem', { lineHeight: '1.75rem', letterSpacing: '-0.01em' }], // 18px
        'apple-xl': ['1.25rem', { lineHeight: '1.75rem', letterSpacing: '-0.01em' }],  // 20px
        'apple-2xl': ['1.5rem', { lineHeight: '2rem', letterSpacing: '-0.02em' }],     // 24px
        'apple-3xl': ['1.875rem', { lineHeight: '2.25rem', letterSpacing: '-0.02em' }], // 30px
        'apple-4xl': ['2.25rem', { lineHeight: '2.5rem', letterSpacing: '-0.03em' }],  // 36px
        'apple-5xl': ['3rem', { lineHeight: '3rem', letterSpacing: '-0.03em' }],       // 48px
        'apple-6xl': ['3.75rem', { lineHeight: '1', letterSpacing: '-0.04em' }],       // 60px
        'apple-7xl': ['4.5rem', { lineHeight: '1', letterSpacing: '-0.04em' }],        // 72px
      },
    },
  },

  plugins: [
    require("tailwindcss-animate"),
    require("@tailwindcss/typography"),
    function ({ addComponents, addUtilities }: any) {
      // 🎨 PREMIUM TYPOGRAPHY SYSTEM - Green-tech SaaS
      addComponents({
        // H1: 54-72px, weight 800, line-height 1.05, letter-spacing -1%
        ".h1": {
          "@apply font-heading font-extrabold text-slate-900": {},
          fontSize: "clamp(3.375rem, 6vw, 4.5rem)",
          lineHeight: "1.05",
          letterSpacing: "-0.01em",
        },
        // H2: 36-42px, weight 700, line-height 1.1
        ".h2": {
          "@apply font-heading font-bold text-slate-900": {},
          fontSize: "clamp(2.25rem, 4vw, 2.625rem)",
          lineHeight: "1.1",
        },
        // H3: 24-28px, weight 600, line-height 1.15
        ".h3": {
          "@apply font-heading font-semibold text-slate-900": {},
          fontSize: "clamp(1.5rem, 3vw, 1.75rem)",
          lineHeight: "1.15",
        },

        // Body: 16-18px, weight 400-500, line-height 1.55-1.65
        ".body-lg": {
          "@apply font-body font-normal text-slate-600": {},
          fontSize: "clamp(1rem, 2vw, 1.125rem)",
          lineHeight: "1.65",
          maxWidth: "46.25rem", /* 740px */
        },
        ".body": {
          "@apply font-body font-normal text-slate-600": {},
          fontSize: "1rem", /* 16px */
          lineHeight: "1.6",
          maxWidth: "46.25rem", /* 740px */
        },
        ".body-sm": {
          "@apply font-body font-medium text-slate-600": {},
          fontSize: "0.875rem", /* 14px */
          lineHeight: "1.55",
        },

        // Captions/Labels: 12-14px, weight 500, letter-spacing +1%
        ".caption": {
          "@apply font-body font-medium text-slate-600": {},
          fontSize: "0.875rem", /* 14px */
          letterSpacing: "0.01em",
        },
        ".label": {
          "@apply font-body font-medium uppercase text-slate-700": {},
          fontSize: "0.75rem", /* 12px */
          letterSpacing: "0.01em",
        },

        // Buttons: 15-16px, weight 600-700
        ".btn-text": {
          "@apply font-body font-semibold": {},
          fontSize: "0.9375rem", /* 15px */
        },

        // Numeric/Mono text
        ".metric": {
          "@apply font-mono font-semibold text-slate-900": {},
        },
        ".stat": {
          "@apply font-mono font-bold text-emerald-600": {},
        },

        // Apple-style buttons
        ".btn-apple": {
          "@apply px-6 py-3 rounded-full font-semibold text-white transition-all duration-200 ease-out":
            {},
          background: "#0071e3",
          "@apply shadow-apple-button hover:shadow-apple-button-hover hover:brightness-110 active:scale-[0.98]": {},
        },
        ".btn-apple-primary": {
          "@apply px-8 py-3.5 rounded-full font-semibold text-white transition-all duration-200 ease-out":
            {},
          background: "linear-gradient(180deg, #10b981 0%, #059669 100%)",
          "@apply shadow-apple-button hover:shadow-apple-button-hover hover:brightness-110 active:scale-[0.98]": {},
        },
        ".btn-apple-secondary": {
          "@apply px-8 py-3.5 rounded-full font-semibold border border-neutral-300 text-neutral-900 bg-white transition-all duration-200 hover:bg-neutral-50 active:scale-[0.98]":
            {},
        },
        ".btn-apple-ghost": {
          "@apply px-6 py-2.5 rounded-full font-medium text-neutral-700 transition-all duration-200 hover:bg-neutral-100/60":
            {},
        },

        // Apple-style cards
        ".card-apple": {
          "@apply rounded-3xl bg-white p-8 shadow-apple-card border border-neutral-200/40 transition-all duration-300 hover:shadow-apple-card-hover":
            {},
        },
        ".card-apple-lg": {
          "@apply rounded-3xl bg-white p-12 shadow-apple-card-lg border border-neutral-200/40":
            {},
        },
        ".card-apple-product": {
          "@apply rounded-2xl bg-white overflow-hidden shadow-apple-card border border-neutral-200/30 transition-all duration-300 hover:shadow-apple-card-hover hover:-translate-y-1":
            {},
        },

        // Premium sections
        ".section": {
          "@apply py-20 sm:py-24 md:py-28 lg:py-32 px-4 sm:px-6 md:px-8 lg:px-12": {},
        },
        ".section-lg": {
          "@apply py-24 sm:py-32 md:py-40 lg:py-48 px-4 sm:px-6 md:px-8 lg:px-12": {},
        },

        // Premium containers
        ".container-max": {
          "@apply max-w-7xl mx-auto": {},
        },
      });

      // Additional utility classes
      addUtilities({
        ".bg-gradient-soft": {
          backgroundImage:
            "linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)",
        },
        ".bg-gradient-hero": {
          backgroundImage:
            "radial-gradient(circle at 80% 20%, rgba(76, 175, 80, 0.08) 0%, transparent 50%), radial-gradient(circle at 15% 85%, rgba(59, 130, 246, 0.06) 0%, transparent 60%)",
        },
        ".glass": {
          "@apply bg-white/85 backdrop-blur-xl border border-white/20": {},
        },
        ".glass-dark": {
          "@apply bg-slate-900/85 backdrop-blur-xl border border-slate-700/20": {},
        },
      });
    },
  ],
} satisfies Config;
