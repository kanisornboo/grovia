import { View } from "react-native";
import { Text } from "@/components/ui/Text";

import { GroceryCategory } from "@/store/grocery-store";
import { Cookie, Croissant, Leaf, type LucideIcon, Milk, Package, Tag } from "lucide-react-native";
import { useThemeColors } from "@/hooks/useThemeColors";

export const categoryIconMap: Record<string, LucideIcon> = {
  Produce: Leaf,
  Dairy: Milk,
  Bakery: Croissant,
  Pantry: Package,
  Snacks: Cookie
};

/** Pastel surface + text color per category (Tailwind classes). */
export const categoryTheme: Record<GroceryCategory, { bg: string; text: string }> = {
  Produce: { bg: "bg-mint", text: "text-mint-foreground" },
  Dairy: { bg: "bg-sky", text: "text-sky-foreground" },
  Bakery: { bg: "bg-peach", text: "text-peach-foreground" },
  Pantry: { bg: "bg-lavender", text: "text-lavender-foreground" },
  Snacks: { bg: "bg-yellow", text: "text-yellow-foreground" }
};

const tileSizes = {
  sm: { box: "size-9 rounded-xl", icon: 16 },
  md: { box: "size-12 rounded-2xl", icon: 20 },
  lg: { box: "size-16 rounded-2xl", icon: 26 }
};

/** Pastel square with the category icon — stands in for a product photo. */
export const CategoryTile = ({
  category,
  size = "lg"
}: {
  category: GroceryCategory;
  size?: keyof typeof tileSizes;
}) => {
  const { categoryIcon } = useThemeColors();
  const IconComponent = categoryIconMap[category] || Tag;
  const { box, icon } = tileSizes[size];

  return (
    <View className={`items-center justify-center ${box} ${categoryTheme[category].bg}`}>
      <IconComponent size={icon} color={categoryIcon[category]} />
    </View>
  );
};

const CategoryBadge = ({ category }: { category: GroceryCategory }) => {
  const IconComponent = categoryIconMap[category] || Tag;
  const { mutedForeground } = useThemeColors();

  return (
    <View className="flex-row items-center gap-1">
      <IconComponent size={12} color={mutedForeground} />
      <Text className="text-xs text-muted-foreground">{category}</Text>
    </View>
  );
};

export default CategoryBadge;
