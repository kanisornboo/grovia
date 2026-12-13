import { GroceryCategory } from "@/store/grocery-store";
import { useColorScheme } from "nativewind";

/**
 * Grovia's signature deep-teal palette. Same in light and dark mode:
 * the welcome screen, the List progress banner and the splash screen use it.
 */
export const brandPalette = {
  gradient: ["#0F5154", "#0B3B3E", "#082B2D"] as const,
  deepTeal: "#0B3B3E",
  mint: "#BFF0DF",
  lime: "#E3F5C4",
  limeInk: "#18322A",
  surface: "#F3FBF8",
  ink: "#12201F"
};

/**
 * Raw color values for places that can't use Tailwind classes
 * (icon `color` props, RefreshControl tint, gradients, shadows, native tab tint,
 * React Navigation theme). Keep in sync with the CSS variables in global.css.
 */
export const themeColors = {
  light: {
    background: "#EAF5F3",
    card: "#FFFFFF",
    border: "#D6E5E4",
    foreground: "hsl(200, 18%, 9%)",
    primary: "hsl(184, 70%, 16%)",
    primaryForeground: "#ffffff",
    secondaryForeground: "hsl(200, 15%, 20%)",
    mutedForeground: "hsl(200, 8%, 45%)",
    brand: "hsl(184, 64%, 42%)",
    brandForeground: "#ffffff",
    destructive: "hsl(6, 74%, 54%)",
    screenGradient: ["#D9F1EC", "#E9F6F3", "#F4F8F8"] as const,
    cardShadow: "0px 8px 24px rgba(30, 120, 130, 0.10)",
    categoryIcon: {
      Produce: "hsl(155, 54%, 25%)",
      Dairy: "hsl(208, 60%, 38%)",
      Bakery: "hsl(35, 70%, 32%)",
      Pantry: "hsl(254, 45%, 42%)",
      Snacks: "hsl(35, 91%, 31%)"
    } satisfies Record<GroceryCategory, string>
  },
  dark: {
    background: "#0E1516",
    card: "#161F22",
    border: "#2B383A",
    foreground: "hsl(175, 25%, 94%)",
    primary: "hsl(159, 62%, 85%)",
    primaryForeground: "hsl(184, 70%, 12%)",
    secondaryForeground: "hsl(180, 20%, 85%)",
    mutedForeground: "hsl(185, 10%, 65%)",
    brand: "hsl(184, 65%, 55%)",
    brandForeground: "#ffffff",
    destructive: "hsl(7, 85%, 70%)",
    screenGradient: ["#0F2427", "#0D181B", "#0C1315"] as const,
    cardShadow: "0px 8px 24px rgba(0, 0, 0, 0.35)",
    categoryIcon: {
      Produce: "hsl(129, 60%, 75%)",
      Dairy: "hsl(208, 70%, 80%)",
      Bakery: "hsl(35, 70%, 75%)",
      Pantry: "hsl(254, 70%, 80%)",
      Snacks: "hsl(52, 80%, 75%)"
    } satisfies Record<GroceryCategory, string>
  }
};

export const useThemeColors = () => {
  const { colorScheme } = useColorScheme();
  return colorScheme === "dark" ? themeColors.dark : themeColors.light;
};
