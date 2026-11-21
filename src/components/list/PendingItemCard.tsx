import { GroceryItem, useGroceryStore } from "@/store/grocery-store";
import { Pressable, Text, View } from "react-native";

import CategoryBadge from "./CategoryBadge";
import PriorityIndicator from "./PriorityIndicator";
import QuantityControls from "./QuantityControls";

const PendingItemCard = ({ item }: { item: GroceryItem }) => {
  const { togglePurchased } = useGroceryStore();

  return (
    <View className="rounded-2xl border border-border bg-card p-4 shadow-sm ">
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
          <CategoryBadge category={item.category} />
        </View>
      </View>

      {/* Bottom Row: Quantity Controls & Delete */}
      <QuantityControls item={item} />
    </View>
  );
};

export default PendingItemCard;
