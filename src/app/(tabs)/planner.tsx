import { View } from "react-native";
import { Text } from "@/components/ui/Text";

import Card from "@/components/ui/Card";
import { FontAwesome6 } from "@expo/vector-icons";
import { KeyboardAwareScrollView } from "react-native-keyboard-controller";
import PlannerFormCard from "@/components/planner/PlannerFormCard";
import PlannerHeroImage from "@/components/planner/PlannerHeroImage";
import SectionHeader from "@/components/ui/SectionHeader";
import TabScreenBackground from "@/components/TabScreenBackground";
import { useGroceryStore } from "@/store/grocery-store";
import { useThemeColors } from "@/hooks/useThemeColors";

const PlannerScreen = () => {
  const { items } = useGroceryStore();
  const { primaryForeground } = useThemeColors();

  // Filter out any undefined items
  const validItems = (items ?? []).filter(Boolean);

  const pendingItems = validItems.filter((item) => !item.purchased).length;
  const highPriorityItems = validItems.filter(
    (item) => !item.purchased && item.priority === "high"
  ).length;
  const totalQuantity = validItems
    .filter((item) => !item.purchased)
    .reduce((sum, item) => sum + item.quantity, 0);

  const stats = [
    { label: "Pending", value: pendingItems, bg: "bg-sky", text: "text-sky-foreground" },
    { label: "Urgent", value: highPriorityItems, bg: "bg-pink", text: "text-pink-foreground" },
    { label: "Units", value: totalQuantity, bg: "bg-lavender", text: "text-lavender-foreground" }
  ];

  return (
    <KeyboardAwareScrollView
      bottomOffset={80}
      contentContainerStyle={{ padding: 20, gap: 16 }}
      className="flex-1 bg-background"
      contentInsetAdjustmentBehavior="automatic"
      keyboardShouldPersistTaps="handled">
      <TabScreenBackground variant="vibrant" />

      <Card className="gap-5 p-5">
        <View className="flex-row items-start justify-between">
          <View className="flex-1 pr-4">
            <Text className="text-xs font-medium text-muted-foreground">Grocery Planner</Text>
            <Text className="mt-1 text-2xl font-bold text-foreground">
              {highPriorityItems} High Priority {highPriorityItems === 1 ? "Item" : "Items"}
            </Text>
            <Text className="mt-1 text-sm text-muted-foreground">
              Organize your next grocery shopping trip efficiently.
            </Text>
          </View>

          <View className="size-11 items-center justify-center rounded-full bg-primary">
            <FontAwesome6 name="wand-magic-sparkles" size={16} color={primaryForeground} />
          </View>
        </View>

        <View className="flex-row gap-3">
          {stats.map((stat) => (
            <View key={stat.label} className={`flex-1 rounded-2xl p-3.5 ${stat.bg}`}>
              <Text className={`text-xs font-semibold ${stat.text} opacity-80`}>{stat.label}</Text>
              <Text className={`mt-1 text-2xl font-bold ${stat.text}`}>{stat.value}</Text>
            </View>
          ))}
        </View>
      </Card>

      <PlannerHeroImage />

      <SectionHeader title="Add New Item" trailing="Quick add" />

      <PlannerFormCard />
    </KeyboardAwareScrollView>
  );
};

export default PlannerScreen;
