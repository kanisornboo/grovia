import { GroceryCategory, useGroceryStore } from "@/store/grocery-store";
import { View } from "react-native";
import { Text } from "@/components/ui/Text";
import Card from "@/components/ui/Card";

import { CategoryTile } from "@/components/list/CategoryBadge";

const InsightsCategorySection = () => {
  const { items } = useGroceryStore();

  const categories: GroceryCategory[] = ["Produce", "Dairy", "Bakery", "Pantry", "Snacks"];

  const getCategoryCount = (category: GroceryCategory) => {
    return items.filter((item) => item.category === category && !item.purchased).length;
  };

  const totalPending = items.filter((item) => !item.purchased).length;

  // Count items per category
  // Create a record of category counts based on the items array
  // e.g { Produce: 3, Dairy: 2, Bakery: 5 }
  // const categoriesCount = items.reduce<Record<string, number>>((acc, item) => {
  //   acc[item.category] = (acc[item.category] ?? 0) + 1;
  //   return acc;
  // }, {});

  // Sort categories by count in descending order
  // const categoryEntries = Object.entries(categoriesCount).sort((a, b) => b[1] - a[1]);

  return (
    <Card className="p-5">
      <Text className="text-xs font-medium text-muted-foreground">Categories</Text>
      <Text className="mt-1 text-lg font-bold text-foreground">Items by Category</Text>

      <View className="mt-4 gap-3">
        {categories.map((category) => {
          const count = getCategoryCount(category);
          const percentage = totalPending > 0 ? (count / totalPending) * 100 : 0;

          return (
            <View key={category} className="flex-row items-center gap-3">
              <CategoryTile category={category} size="md" />

              <View className="flex-1">
                <View className="flex-row justify-between items-center mb-1">
                  <Text className="text-sm font-semibold text-foreground">{category}</Text>
                  <Text className="text-sm font-bold text-foreground">{count}</Text>
                </View>
                <View className="h-2 overflow-hidden rounded-full bg-secondary">
                  <View className="h-2 rounded-full bg-brand" style={{ width: `${percentage}%` }} />
                </View>
              </View>
            </View>
          );
        })}
      </View>
    </Card>
  );
};

export default InsightsCategorySection;
