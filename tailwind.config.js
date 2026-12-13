/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      // React Native uses only the first family and can't pick a weight inside a
      // custom font, so every Poppins weight is its own family (names match the
      // fonts loaded by useFonts in src/app/_layout.tsx).
      fontFamily: {
        sans: ["Poppins_400Regular"],
        poppins: ["Poppins_400Regular"],
        "poppins-medium": ["Poppins_500Medium"],
        "poppins-semibold": ["Poppins_600SemiBold"],
        "poppins-bold": ["Poppins_700Bold"]
      },
      colors: {
        background: "hsl(var(--background) / <alpha-value>)",
        foreground: "hsl(var(--foreground) / <alpha-value>)",
        card: "hsl(var(--card) / <alpha-value>)",
        "card-foreground": "hsl(var(--card-foreground) / <alpha-value>)",
        primary: {
          DEFAULT: "hsl(var(--primary) / <alpha-value>)",
          foreground: "hsl(var(--primary-foreground) / <alpha-value>)"
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary) / <alpha-value>)",
          foreground: "hsl(var(--secondary-foreground) / <alpha-value>)"
        },
        muted: {
          DEFAULT: "hsl(var(--muted) / <alpha-value>)",
          foreground: "hsl(var(--muted-foreground) / <alpha-value>)"
        },
        accent: {
          DEFAULT: "hsl(var(--accent) / <alpha-value>)"
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive) / <alpha-value>)",
          foreground: "hsl(var(--destructive-foreground) / <alpha-value>)"
        },
        border: "hsl(var(--border) / <alpha-value>)",
        input: "hsl(var(--input) / <alpha-value>)",
        ring: "hsl(var(--ring) / <alpha-value>)",
        brand: {
          DEFAULT: "hsl(var(--brand) / <alpha-value>)",
          foreground: "hsl(var(--brand-foreground) / <alpha-value>)",
          soft: "hsl(var(--brand-soft) / <alpha-value>)"
        },
        highlight: {
          DEFAULT: "hsl(var(--highlight) / <alpha-value>)",
          foreground: "hsl(var(--highlight-foreground) / <alpha-value>)"
        },
        success: {
          DEFAULT: "hsl(var(--success) / <alpha-value>)"
        },
        "priority-low": {
          DEFAULT: "hsl(var(--priority-low) / <alpha-value>)",
          foreground: "hsl(var(--priority-low-foreground) / <alpha-value>)"
        },
        "priority-medium": {
          DEFAULT: "hsl(var(--priority-medium) / <alpha-value>)",
          foreground: "hsl(var(--priority-medium-foreground) / <alpha-value>)"
        },
        "priority-high": {
          DEFAULT: "hsl(var(--priority-high) / <alpha-value>)",
          foreground: "hsl(var(--priority-high-foreground) / <alpha-value>)"
        },
        // Pastel Accent Colors
        yellow: {
          DEFAULT: "hsl(var(--yellow) / <alpha-value>)",
          foreground: "hsl(var(--yellow-foreground) / <alpha-value>)"
        },
        lavender: {
          DEFAULT: "hsl(var(--lavender) / <alpha-value>)",
          foreground: "hsl(var(--lavender-foreground) / <alpha-value>)"
        },
        mint: {
          DEFAULT: "hsl(var(--mint) / <alpha-value>)",
          foreground: "hsl(var(--mint-foreground) / <alpha-value>)"
        },
        peach: {
          DEFAULT: "hsl(var(--peach) / <alpha-value>)",
          foreground: "hsl(var(--peach-foreground) / <alpha-value>)"
        },
        pink: {
          DEFAULT: "hsl(var(--pink) / <alpha-value>)",
          foreground: "hsl(var(--pink-foreground) / <alpha-value>)"
        },
        sky: {
          DEFAULT: "hsl(var(--sky) / <alpha-value>)",
          foreground: "hsl(var(--sky-foreground) / <alpha-value>)"
        }
      }
    }
  },
  // font-normal / font-medium / font-semibold / font-bold switch the Poppins
  // file instead of setting fontWeight (a synthetic weight on top of a custom
  // font renders faux-bold on Android). Order matters: later rules win, so a
  // weight class overrides the font-normal default applied by ui/Text.
  corePlugins: {
    fontWeight: false
  },
  plugins: [
    ({ addUtilities }) => {
      addUtilities({
        ".font-normal": { fontFamily: "Poppins_400Regular" },
        ".font-medium": { fontFamily: "Poppins_500Medium" },
        ".font-semibold": { fontFamily: "Poppins_600SemiBold" },
        ".font-bold": { fontFamily: "Poppins_700Bold" },
        ".font-extrabold": { fontFamily: "Poppins_700Bold" }
      });
    }
  ]
};
