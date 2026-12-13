import { View } from "react-native";
import { Text } from "@/components/ui/Text";
import Card from "@/components/ui/Card";

import { useGroceryStore } from "@/store/grocery-store";
import { FontAwesome6 } from "@expo/vector-icons";
import { useThemeColors } from "@/hooks/useThemeColors";

const InsightsStateSection = () => {
  const { items } = useGroceryStore();
  const { foreground } = useThemeColors();

  const totalItems = items.length;
  const completedItems = items.filter((item) => item.purchased).length;
  const pendingItems = totalItems - completedItems;

  const completionRate = totalItems === 0 ? 0 : (completedItems / totalItems) * 100;


  const stats = [
    { label: "Total", value: totalItems, icon: "list-check", bg: "bg-sky" },
    { label: "Pending", value: pendingItems, icon: "clock", bg: "bg-peach" },
    { label: "Completed", value: completedItems, icon: "circle-check", bg: "bg-brand-soft" }
  ];

  return (
    <Card className="p-5">
      <Text className="text-xs font-medium text-muted-foreground">
        Overview
      </Text>
      <Text className="mt-1 text-lg font-bold text-foreground">Shopping Statistics</Text>

      {/* Stats Grid */}
      <View className="mt-4 flex-row gap-3">
        {stats.map((stat) => (
          <View
            key={stat.label}
            className={`flex-1 items-center rounded-2xl p-3.5 ${stat.bg}`}>
            <View className="mb-2 size-9 items-center justify-center rounded-full bg-card">
              <FontAwesome6 name={stat.icon} size={14} color={foreground} />
            </View>
            <Text className="text-2xl font-bold text-foreground">{stat.value}</Text>
            <Text className="text-xs text-muted-foreground mt-0.5">{stat.label}</Text>
          </View>
        ))}
      </View>

      {/* Progress Bar */}
      <View className="mt-4">
        <View className="flex-row justify-between items-center mb-2">
          <Text className="text-sm text-muted-foreground">Completion Rate</Text>
          <Text className="text-sm font-semibold text-foreground">{completionRate.toFixed(0)}%</Text>
        </View>
        <View className="h-2.5 overflow-hidden rounded-full bg-secondary">
          <View
            className="h-2.5 bg-brand rounded-full"
            style={{ width: `${completionRate}%` }}
          />
        </View>
      </View>
    </Card>
  );
};

export default InsightsStateSection;
