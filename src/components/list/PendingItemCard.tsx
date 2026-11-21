import { GroceryItem, useGroceryStore } from "@/store/grocery-store";
import { Pressable, Text, View } from "react-native";

import Ionicons from "@expo/vector-icons/Ionicons";
import CategoryBadge from "./CategoryBadge";
import PriorityIndicator from "./PriorityIndicator";
import QuantityControls from "./QuantityControls";

export const priorityConfig = {
  low: {
    bg: "bg-priority-low",
    text: "text-priority-low-foreground",
    dot: "bg-green-500"
  },
  medium: {
    bg: "bg-priority-medium",
    text: "text-priority-medium-foreground",
    dot: "bg-yellow-500"
  },
  high: {
    bg: "bg-priority-high",
    text: "text-priority-high-foreground",
    dot: "bg-red-500"
  }
};

export const categoryIcons: Record<string, keyof typeof Ionicons.glyphMap> = {
  Produce: "leaf-outline",
  Dairy: "water-outline",
  Bakery: "cafe-outline",
  Pantry: "cube-outline",
  Snacks: "fast-food-outline"
};

const PendingItemCard = ({ item }: { item: GroceryItem }) => {
  const { removeItem, togglePurchased, updateQuantity } = useGroceryStore();
  const priority = priorityConfig[item.priority];

  const categoryIcon = categoryIcons[item.category] || "pricetag-outline";

  return (
    <View className="rounded-2xl border border-border bg-card p-4 shadow-sm">
      <View className="flex-row items-center gap-3">
        {/* Radio Button */}
        <Pressable
          className="size-6 items-center justify-center rounded-full border-2 border-primary/30 bg-primary/5 active:bg-primary/20"
          onPress={() => togglePurchased(item.id)}>
          <View className="size-3 rounded-sm bg-transparent" />
        </Pressable>

        {/* Item Details */}
        <View className="flex-1 gap-1">
          <View className="flex-row items-center gap-2">
            {/* Item Name */}
            <Text className="flex-1 text-base font-semibold text-card-foreground">{item.name}</Text>

            {/* Priority Indicator */}
            <PriorityIndicator item={item} />
          </View>

          {/* Category Badge */}
          <CategoryBadge categoryIcon={categoryIcon} item={item} />
        </View>
      </View>

      {/* Bottom Row: Quantity Controls & Delete */}
      <QuantityControls item={item} />
    </View>
  );
};

export default PendingItemCard;
