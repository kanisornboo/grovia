import { Alert, Pressable, View } from "react-native";
import { Text } from "@/components/ui/Text";

import { useGroceryStore } from "@/store/grocery-store";
import { FontAwesome6 } from "@expo/vector-icons";
import { useColorScheme } from "nativewind";

const ClearCompletedButton = () => {
  const { items, clearPurchased } = useGroceryStore();
  const { colorScheme } = useColorScheme();
  const isDark = colorScheme === "dark";

  const completedCount = items.filter((item) => item.purchased).length;
  const destructiveColor = isDark ? "hsl(7, 85%, 70%)" : "hsl(6, 74%, 54%)";

  const handleClear = () => {
    if (completedCount === 0) return;

    Alert.alert(
      "Clear Completed Items",
      `Are you sure you want to remove ${completedCount} completed ${completedCount === 1 ? "item" : "items"}?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Clear All",
          style: "destructive",
          onPress: clearPurchased
        }
      ]
    );
  };

  if (completedCount === 0) return null;

  return (
    <Pressable
      onPress={handleClear}
      className="rounded-3xl bg-destructive p-4 active:bg-destructive/80">
      <View className="flex-row items-center justify-between">
        <View className="flex-row items-center gap-3">
          <View className="size-11 items-center justify-center rounded-2xl bg-card/70">
            <FontAwesome6 name="trash-can" size={16} color={destructiveColor} />
          </View>
          <View>
            <Text className="text-sm font-semibold text-destructive-foreground">
              Clear Completed Items
            </Text>
            <Text className="text-xs text-destructive-foreground/70">
              {completedCount} {completedCount === 1 ? "item" : "items"} will be removed
            </Text>
          </View>
        </View>

        <FontAwesome6 name="chevron-right" size={14} color={destructiveColor} />
      </View>
    </Pressable>
  );
};

export default ClearCompletedButton;
