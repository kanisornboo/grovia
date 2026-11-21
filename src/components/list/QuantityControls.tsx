import { GroceryItem, useGroceryStore } from "@/store/grocery-store";
import { Pressable, Text, View } from "react-native";

import { Minus, Plus, Trash2 } from "lucide-react-native";

const QuantityControls = ({ item }: { item: GroceryItem }) => {
  const { removeItem, updateQuantity } = useGroceryStore();

  return (
    <View className="mt-3 flex-row items-center justify-between border-t border-border/50 pt-3">
      {/* Quantity Controls */}
      <View className="flex-row items-center gap-1">
        {/* Decrease Quantity Button */}
        <Pressable
          className="size-10 items-center justify-center rounded-full bg-secondary/50 active:bg-secondary"
          onPress={() => updateQuantity(item.id, Math.max(item.quantity - 1, 1))}>
          <Minus size={18} color="#6b7280" />
        </Pressable>

        <View className="min-w-[40px] items-center">
          <Text className="text-base font-semibold text-card-foreground">{item.quantity}</Text>
        </View>

        {/* Increase Quantity Button */}
        <Pressable
          className="size-10 items-center justify-center rounded-full bg-secondary/50 active:bg-secondary"
          onPress={() => updateQuantity(item.id, Math.min(item.quantity + 1, 99))}>
          <Plus size={18} color="#6b7280" />
        </Pressable>
      </View>

      {/* Delete Button */}
      <Pressable
        className="size-10 items-center justify-center rounded-full bg-red-500/10 active:bg-red-500/20"
        onPress={() => removeItem(item.id)}>
        <Trash2 size={16} color="#ef4444" />
      </Pressable>
    </View>
  );
};

export default QuantityControls;
