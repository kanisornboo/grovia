import { GroceryItem, useGroceryStore } from "@/store/grocery-store";
import { Check, ChevronDown, ChevronUp, RotateCcw, Trash2 } from "lucide-react-native";
import { Pressable, View } from "react-native";
import { Text } from "@/components/ui/Text";

import Card from "@/components/ui/Card";
import { useState } from "react";
import { categoryIconMap } from "./CategoryBadge";
import { useColorScheme } from "nativewind";

const CompletedItemRow = ({ item }: { item: GroceryItem }) => {
  const { togglePurchased, removeItem } = useGroceryStore();
  const IconComponent = categoryIconMap[item.category];
  const { colorScheme } = useColorScheme();
  const isDark = colorScheme === "dark";

  const successColor = isDark ? "hsl(184, 65%, 55%)" : "hsl(184, 64%, 42%)";
  const mutedColor = isDark ? "hsl(185, 10%, 65%)" : "hsl(200, 8%, 45%)";

  return (
    <View className="flex-row items-center py-3 border-b border-border/30">
      {/* Checkmark */}
      <View className="size-5 items-center justify-center rounded-full bg-brand-soft mr-3">
        <Check size={12} color={successColor} />
      </View>

      {/* Item Info */}
      <View className="flex-1">
        <Text className="text-base text-muted-foreground line-through">{item.name}</Text>
        <View className="flex-row items-center gap-1 mt-0.5">
          {IconComponent ? <IconComponent size={11} color={mutedColor} /> : null}
          <Text className="text-xs text-muted-foreground" numberOfLines={1}>
            {item.category}
            {item.purchasedBy ? ` · bought by ${item.purchasedBy}` : ""}
          </Text>
        </View>
      </View>

      {/* Actions */}
      <View className="flex-row items-center gap-2">
        <Pressable
          className="size-10 items-center justify-center rounded-lg active:bg-secondary/50"
          onPress={() => togglePurchased(item.id)}>
          <RotateCcw size={18} color={mutedColor} />
        </Pressable>
        <Pressable
          className="size-8 items-center justify-center rounded-lg active:bg-destructive/50"
          onPress={() => removeItem(item.id)}>
          <Trash2 size={18} color={mutedColor} />
        </Pressable>
      </View>
    </View>
  );
};

const CompletedItemCard = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const { items, togglePurchased, clearPurchased } = useGroceryStore();
  const completedItems = (items ?? []).filter((item) => item && item.purchased);
  const count = completedItems.length;
  const { colorScheme } = useColorScheme();
  const isDark = colorScheme === "dark";

  const successColor = isDark ? "hsl(184, 65%, 55%)" : "hsl(184, 64%, 42%)";
  const mutedColor = isDark ? "hsl(185, 10%, 65%)" : "hsl(200, 8%, 45%)";

  // If there are no completed items, don't render the component
  if (count === 0) return null;

  const handleRestoreAll = () => {
    completedItems.forEach((item) => togglePurchased(item.id));
  };

  return (
    <Card className="mt-2">
      {/* Header */}
      <Pressable className="flex-row items-center p-4" onPress={() => setIsExpanded(!isExpanded)}>
        {/* Green Circle with Checkmark */}
        <View className="size-12 items-center justify-center rounded-2xl bg-brand-soft mr-3">
          <Check size={20} color={successColor} />
        </View>

        {/* Title & Subtitle */}
        <View className="flex-1">
          <Text className="text-base font-bold text-card-foreground">Completed items</Text>
          <Text className="text-sm text-muted-foreground">
            {count} {count === 1 ? "item" : "items"} completed
          </Text>
        </View>

        {/* Count Badge & Chevron */}
        <View className="flex-row items-center gap-2">
          <View className="min-w-[28px] h-7 items-center justify-center rounded-full bg-primary px-2">
            <Text className="text-xs font-bold text-primary-foreground">{count}</Text>
          </View>
          {isExpanded ? (
            <ChevronUp size={20} color={mutedColor} />
          ) : (
            <ChevronDown size={20} color={mutedColor} />
          )}
        </View>
      </Pressable>

      {/* Expanded Content */}
      {isExpanded && (
        <>
          {/* Item List */}
          <View className="px-4">
            {completedItems.map((item) => (
              <CompletedItemRow key={item.id} item={item} />
            ))}
          </View>

          {/* Footer Actions */}
          <View className="flex-row items-center justify-between p-4 border-t border-border/30">
            <Pressable onPress={handleRestoreAll}>
              <Text className="text-sm font-semibold text-brand">Restore all</Text>
            </Pressable>
            <Pressable onPress={clearPurchased}>
              <Text className="text-sm font-medium text-muted-foreground">Clear completed</Text>
            </Pressable>
          </View>
        </>
      )}
    </Card>
  );
};

export default CompletedItemCard;
