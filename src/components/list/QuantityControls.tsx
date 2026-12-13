import { GroceryItem, useGroceryStore } from "@/store/grocery-store";
import { Pressable, View } from "react-native";
import { Text } from "@/components/ui/Text";

import { Minus, Plus } from "lucide-react-native";
import { useThemeColors } from "@/hooks/useThemeColors";

/** Outlined pill stepper: − qty + */
const QuantityControls = ({ item }: { item: GroceryItem }) => {
  const { updateQuantity } = useGroceryStore();
  const { foreground } = useThemeColors();

  return (
    <View className="h-9 flex-row items-center self-start rounded-full border border-border bg-card px-1">
      <Pressable
        hitSlop={6}
        className="size-7 items-center justify-center rounded-full active:bg-secondary"
        onPress={() => updateQuantity(item.id, Math.max(item.quantity - 1, 1))}>
        <Minus size={14} color={foreground} />
      </Pressable>

      <Text className="min-w-[32px] text-center text-sm font-bold text-card-foreground">
        {item.quantity}
      </Text>

      <Pressable
        hitSlop={6}
        className="size-7 items-center justify-center rounded-full active:bg-secondary"
        onPress={() => updateQuantity(item.id, Math.min(item.quantity + 1, 99))}>
        <Plus size={14} color={foreground} />
      </Pressable>
    </View>
  );
};

export default QuantityControls;
