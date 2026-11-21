import { GroceryItem, useGroceryStore } from "@/store/grocery-store";
import { Pressable, Text, View } from "react-native";

import Ionicons from "@expo/vector-icons/Ionicons";

const QuantityControls = ({ item }: { item: GroceryItem }) => {
  const { removeItem, togglePurchased, updateQuantity } = useGroceryStore();

  return (
    <View className="mt-3 flex-row items-center justify-between border-t border-border/50 pt-3">
      {/* Quantity Controls */}
      <View className="flex-row items-center gap-1">
        {/* Decrease Quantity Button */}
        <Pressable
          className="size-10 items-center justify-center rounded-full bg-secondary/50 active:bg-secondary"
          onPress={() => updateQuantity(item.id, Math.max(item.quantity - 1, 1))}>
          <Ionicons name="remove" size={18} color="#6b7280" />
        </Pressable>

        <View className="min-w-[40px] items-center">
          <Text className="text-base font-semibold text-card-foreground">{item.quantity}</Text>
          {/* Input field that also allows user to type in */}
          {/* <TextInput
            className="text-center text-base font-semibold text-card-foreground"
            keyboardType="numeric"
            value={String(item.quantity)}
            onChangeText={(text) => {
              const quantity = parseInt(text, 10);
              if (!isNaN(quantity)) {
                updateQuantity(item.id, Math.min(Math.max(quantity, 1), 99));
              }
            }}
          /> */}
        </View>

        {/* Increase Quantity Button */}
        <Pressable
          className="size-10 items-center justify-center rounded-full bg-secondary/50 active:bg-secondary"
          onPress={() => updateQuantity(item.id, Math.min(item.quantity + 1, 99))}>
          <Ionicons name="add" size={18} color="#6b7280" />
        </Pressable>
      </View>

      {/* Delete Button */}
      <Pressable
        className="size-10 items-center justify-center rounded-full bg-red-500/10 active:bg-red-500/20"
        onPress={() => removeItem(item.id)}>
        <Ionicons name="trash-outline" size={16} color="#ef4444" />
      </Pressable>
    </View>
  );
};

export default QuantityControls;
