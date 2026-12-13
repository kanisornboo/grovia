import { View } from "react-native";
import { Text } from "@/components/ui/Text";
import Card from "@/components/ui/Card";

import { useGroceryStore, GroceryPriority } from "@/store/grocery-store";
import { priorityConfig } from "@/components/list/PriorityIndicator";
import { FontAwesome6 } from "@expo/vector-icons";
import { useColorScheme } from "nativewind";

const priorityIcons: Record<GroceryPriority, string> = {
  low: "seedling",
  medium: "compass",
  high: "bolt"
};

const InsightsPrioritySection = () => {
  const { items } = useGroceryStore();
  const { colorScheme } = useColorScheme();
  const isDark = colorScheme === "dark";

  const priorities: GroceryPriority[] = ["high", "medium", "low"];

  const getPriorityData = (priority: GroceryPriority) => {
    const priorityItems = items.filter((item) => item.priority === priority && !item.purchased);
    const count = priorityItems.length;
    const totalQuantity = priorityItems.reduce((sum, item) => sum + item.quantity, 0);
    return { count, totalQuantity };
  };

  const totalPending = items.filter((item) => !item.purchased).length;

  return (
    <Card className="p-5">
      <Text className="text-xs font-medium text-muted-foreground">
        Priority
      </Text>
      <Text className="mt-1 text-lg font-bold text-foreground">Items by Priority</Text>

      <View className="mt-4 gap-3">
        {priorities.map((priority) => {
          const { count, totalQuantity } = getPriorityData(priority);
          const percentage = totalPending > 0 ? (count / totalPending) * 100 : 0;
          const config = priorityConfig[priority];
          const iconColor = isDark ? "hsl(185, 10%, 65%)" : "hsl(200, 8%, 45%)";

          return (
            <View key={priority} className={`rounded-2xl ${config.bg} p-3.5`}>
              <View className="flex-row items-center justify-between">
                <View className="flex-row items-center gap-3">
                  <View className="size-9 items-center justify-center rounded-full bg-card/50">
                    <FontAwesome6 name={priorityIcons[priority]} size={14} color={iconColor} />
                  </View>
                  <View>
                    <Text className={`text-sm font-semibold capitalize ${config.text}`}>
                      {priority} Priority
                    </Text>
                    <Text className={`text-xs ${config.text} opacity-80`}>
                      {count} {count === 1 ? "item" : "items"} · {totalQuantity} units
                    </Text>
                  </View>
                </View>

                <View className="items-end">
                  <Text className={`text-xl font-bold ${config.text}`}>{count}</Text>
                </View>
              </View>

              {/* Mini progress bar */}
              <View className="mt-3 h-1 overflow-hidden rounded-full bg-card/30">
                <View
                  className="h-1 rounded-full bg-card/60"
                  style={{ width: `${percentage}%` }}
                />
              </View>
            </View>
          );
        })}
      </View>
    </Card>
  );
};

export default InsightsPrioritySection;
