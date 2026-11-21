import { GroceryItem, useGroceryStore } from "@/store/grocery-store";
import { Pressable, Text, View } from "react-native";

import { Check, ChevronDown, ChevronUp, RotateCcw, Trash2 } from "lucide-react-native";
import { useState } from "react";
import { categoryIconMap } from "./CategoryBadge";

const CompletedItemRow = ({ item }: { item: GroceryItem }) => {
  const { togglePurchased, removeItem } = useGroceryStore();
  const IconComponent = categoryIconMap[item.category];

  return (
    <View className="flex-row items-center py-3 border-b border-border/30">
      {/* Checkmark */}
      <View className="size-5 items-center justify-center rounded-full bg-primary/10 mr-3">
        <Check size={12} color="#22c55e" />
      </View>

      {/* Item Info */}
      <View className="flex-1">
        <Text className="text-base text-muted-foreground line-through">{item.name}</Text>
        <View className="flex-row items-center gap-1 mt-0.5">
          {IconComponent ? (
            <IconComponent size={11} color="#9ca3af" />
          ) : null}
          <Text className="text-xs text-muted-foreground">{item.category}</Text>
        </View>
      </View>

      {/* Actions */}
      <View className="flex-row items-center gap-2">
        <Pressable
          className="size-10 items-center justify-center rounded-lg active:bg-secondary/50"
          onPress={() => togglePurchased(item.id)}>
          <RotateCcw size={18} color="#9ca3af" />
        </Pressable>
        <Pressable
          className="size-8 items-center justify-center rounded-lg active:bg-red-500/10"
          onPress={() => removeItem(item.id)}>
          <Trash2 size={18} color="#9ca3af" />
        </Pressable>
      </View>
    </View>
  );
};

const CompletedItemCard = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const { items, togglePurchased, clearPurchased } = useGroceryStore();
  const completedItems = items.filter((item) => item.purchased);
  const count = completedItems.length;

  // If there are no completed items, don't render the component
  if (count === 0) return null;

  const handleRestoreAll = () => {
    completedItems.forEach((item) => togglePurchased(item.id));
  };

  return (
    <View className="rounded-2xl border border-border bg-card shadow-sm">
      {/* Header */}
      <Pressable className="flex-row items-center p-4" onPress={() => setIsExpanded(!isExpanded)}>
        {/* Green Circle with Checkmark */}
        <View className="size-10 items-center justify-center rounded-full bg-primary/10 mr-3">
          <Check size={20} color="#22c55e" />
        </View>

        {/* Title & Subtitle */}
        <View className="flex-1">
          <Text className="text-base font-semibold text-card-foreground">Completed items</Text>
          <Text className="text-sm text-muted-foreground">
            {count} {count === 1 ? "item" : "items"} completed
          </Text>
        </View>

        {/* Count Badge & Chevron */}
        <View className="flex-row items-center gap-2">
          <View className="min-w-[24px] h-6 items-center justify-center rounded-full bg-secondary px-2">
            <Text className="text-sm font-medium text-muted-foreground">{count}</Text>
          </View>
          {isExpanded ? (
            <ChevronUp size={20} color="#9ca3af" />
          ) : (
            <ChevronDown size={20} color="#9ca3af" />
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
              <Text className="text-sm font-medium text-primary">Restore all</Text>
            </Pressable>
            <Pressable onPress={clearPurchased}>
              <Text className="text-sm font-medium text-muted-foreground">Clear completed</Text>
            </Pressable>
          </View>
        </>
      )}
    </View>
  );
};

export default CompletedItemCard;
