import { ScrollView, Text, View } from "react-native";

import { FontAwesome6 } from "@expo/vector-icons";
import PlannerFormCard from "@/components/planner/PlannerFormCard";
import PlannerHeroImage from "@/components/planner/PlannerHeroImage";
import TabScreenBackground from "@/components/TabScreenBackground";
import { useGroceryStore } from "@/store/grocery-store";

const PlannerScreen = () => {
  const { items } = useGroceryStore();
  const pendingItems = items.filter((item) => !item.purchased).length;
  const highPriorityItems = items.filter(
    (item) => !item.purchased && item.priority === "high"
  ).length;
  const purchasedItems = items.filter((item) => item.purchased).length;
  const lowPriorityItems = items.filter(
    (item) => !item.purchased && item.priority === "low"
  ).length;

  const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);
  const purchasedQuantity = items
    .filter((item) => item.purchased)
    .reduce((sum, item) => sum + item.quantity, 0);
  const lowPriorityQuantity = items
    .filter((item) => !item.purchased && item.priority === "low")
    .reduce((sum, item) => sum + item.quantity, 0);

  return (
    <ScrollView
      contentContainerStyle={{ padding: 20, gap: 14 }}
      className="flex-1 py-4 bg-background"
      contentInsetAdjustmentBehavior="automatic">
      <TabScreenBackground variant="vibrant" />

      <View className="gap-4 rounded-xl border border-border bg-card/70 p-5">
        <View className="flex-row items-start justify-between">
          <View className="flex-1 pr-4">
            <Text className="font-bold text-xs uppercase tracking-[1.2px] text-muted-foreground">
              Grocery Planner
            </Text>
            <Text className="mt-1 text-3xl font-bold leading-9 text-foreground">
              High Priority Items: {highPriorityItems}
            </Text>
            <Text className="mt-2 text-sm leading-5 text-muted-foreground">
              Organize your next grocery shopping trip efficiently.
            </Text>
          </View>

          <View className="p-2 bg-primary rounded-full">
            <FontAwesome6 name="wand-magic-sparkles" size={18} color="#ffffff" />
          </View>
        </View>

        <View className="flex-row gap-2">
          {/* Pending Items Section */}
          <View className="flex-1 rounded-xl border border-border bg-background/80 p-3">
            <Text className="font-medium text-xs uppercase tracking-[1.2px] text-muted-foreground">
              Pending
            </Text>
            <Text className="mt-1 text-xs font-bold leading-9 text-foreground">{pendingItems}</Text>
          </View>

          {/* High Priority Items Section */}
          <View className="flex-1 rounded-2xl border border-border bg-background/80 p-3">
            <Text className="font-medium text-xs uppercase tracking-[1.2px] text-muted-foreground">
              High Priority
            </Text>
            <Text className="mt-1 text-xs font-bold leading-9 text-foreground">
              {highPriorityItems}
            </Text>
          </View>

          {/* Low Priority Items Section */}
          <View className="flex-1 rounded-xl border border-border bg-background/80 p-3">
            <Text className="font-medium text-xs uppercase tracking-[1.2px] text-muted-foreground">
              Units
            </Text>
            <Text className="mt-1 text-xs font-bold leading-9 text-foreground">
              {lowPriorityQuantity}
            </Text>
          </View>
        </View>
      </View>

      <PlannerHeroImage />

      <View className="px-1">
        <Text className="text-sm leading-5 text-muted-foreground uppercase">
          Build your grocery list efficiently.
        </Text>
        <Text className="text-sm leading-5 text-foreground">
          Add items to your grocery list based on priority and units.
        </Text>
      </View>

      <PlannerFormCard />
    </ScrollView>
  );
};

export default PlannerScreen;
