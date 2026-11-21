import { Text, View } from "react-native";

import { GroceryCategory } from "@/store/grocery-store";
import { Cookie, Croissant, Leaf, type LucideIcon, Milk, Package, Tag } from "lucide-react-native";

export const categoryIconMap: Record<string, LucideIcon> = {
  Produce: Leaf,
  Dairy: Milk,
  Bakery: Croissant,
  Pantry: Package,
  Snacks: Cookie
};

const CategoryBadge = ({ category }: { category: GroceryCategory }) => {
  const IconComponent = categoryIconMap[category] || Tag;

  return (
    <View className="flex-row items-center gap-1">
      <IconComponent size={12} color="#9ca3af" />
      <Text className="text-xs text-muted-foreground">{category}</Text>
    </View>
  );
};

export default CategoryBadge;
