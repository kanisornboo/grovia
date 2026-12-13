import { GroceryItem, useGroceryStore } from "@/store/grocery-store";
import { Pressable, View } from "react-native";
import { Text } from "@/components/ui/Text";

import { Check, Trash2 } from "lucide-react-native";
import Card from "@/components/ui/Card";
import { CategoryTile } from "./CategoryBadge";
import PriorityIndicator from "./PriorityIndicator";
import QuantityControls from "./QuantityControls";
import { useThemeColors } from "@/hooks/useThemeColors";

/** Cart-style row: pastel tile, name + meta, stepper, trash and a round "done" button. */
const PendingItemCard = ({ item }: { item: GroceryItem }) => {
  const { togglePurchased, removeItem } = useGroceryStore();
  const { mutedForeground, primaryForeground } = useThemeColors();

  return (
    <Card className="flex-row gap-3 p-3">
      <CategoryTile category={item.category} size="lg" />

      <View className="flex-1 gap-2">
        {/* Name + trash */}
        <View className="flex-row items-start gap-2">
          <View className="flex-1">
            <Text className="text-base font-bold text-card-foreground" numberOfLines={1}>
              {item.name}
            </Text>
            <Text className="mt-0.5 text-xs text-muted-foreground" numberOfLines={1}>
              {item.category}
              {item.addedBy ? ` · added by ${item.addedBy}` : ""}
            </Text>
          </View>

          <Pressable
            hitSlop={8}
            accessibilityLabel={`Remove ${item.name}`}
            className="size-7 items-center justify-center rounded-full active:bg-destructive"
            onPress={() => removeItem(item.id)}>
            <Trash2 size={16} color={mutedForeground} />
          </Pressable>
        </View>

        {/* Stepper + priority + done */}
        <View className="flex-row items-center gap-2">
          <QuantityControls item={item} />
          <View className="flex-1 items-start">
            <PriorityIndicator item={item} />
          </View>

          <Pressable
            accessibilityLabel={`Mark ${item.name} as purchased`}
            className="size-9 items-center justify-center rounded-full bg-primary active:opacity-80"
            onPress={() => togglePurchased(item.id)}>
            <Check size={16} color={primaryForeground} strokeWidth={3} />
          </Pressable>
        </View>
      </View>
    </Card>
  );
};

export default PendingItemCard;
