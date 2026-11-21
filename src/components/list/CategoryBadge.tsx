import { Text, View } from "react-native";

import { GroceryItem } from "@/store/grocery-store";
import Ionicons from "@expo/vector-icons/Ionicons";

const CategoryBadge = ({
  categoryIcon,
  item
}: {
  categoryIcon: keyof typeof Ionicons.glyphMap;
  item: GroceryItem;
}) => {
  return (
    <View className="flex-row items-center gap-1">
      <Ionicons name={categoryIcon} size={12} color="#9ca3af" />
      <Text className="text-xs text-muted-foreground">{item.category}</Text>
    </View>
  );
};

export default CategoryBadge;
