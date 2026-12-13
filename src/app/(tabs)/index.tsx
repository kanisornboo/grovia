import { FlatList, RefreshControl, View } from "react-native";
import { Text } from "@/components/ui/Text";

import CategoryFilter, { CategoryFilterValue } from "@/components/list/CategoryFilter";
import CompletedItemCard from "@/components/list/CompletedItemCard";
import ListHeroCard from "@/components/list/ListHeroCard";
import PendingItemCard from "@/components/list/PendingItemCard";
import SectionHeader from "@/components/ui/SectionHeader";
import TabScreenBackground from "../../components/TabScreenBackground";
import { useGroceryStore } from "@/store/grocery-store";
import { useCallback, useState } from "react";
import { useFocusEffect } from "expo-router";
import { useColorScheme } from "nativewind";

export default function ListScreen() {
  const { items, loadItems, error } = useGroceryStore();
  const { colorScheme } = useColorScheme();
  const isDark = colorScheme === "dark";

  const [category, setCategory] = useState<CategoryFilterValue>("All");
  const [refreshing, setRefreshing] = useState(false);

  // Filter out any undefined items and get pending items in the selected category
  const pendingItems = (items ?? []).filter(
    (item) => item && !item.purchased && (category === "All" || item.category === category)
  );

  const primaryColor = isDark ? "hsl(184, 65%, 55%)" : "hsl(184, 64%, 42%)";

  // Pick up family members' changes whenever this tab is shown
  useFocusEffect(
    useCallback(() => {
      loadItems({ silent: true });
    }, [loadItems])
  );

  const handleRefresh = useCallback(async () => {
    setRefreshing(true);
    await loadItems();
    setRefreshing(false);
  }, [loadItems]);

  return (
    <View className="flex-1 bg-background">
      <TabScreenBackground variant="vibrant" />

      <FlatList
        className="flex-1"
        contentInsetAdjustmentBehavior="automatic"
        showsVerticalScrollIndicator={false}
        data={pendingItems}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <PendingItemCard item={item} />}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            tintColor={primaryColor}
            colors={[primaryColor]}
          />
        }
        contentContainerStyle={{
          padding: 20,
          gap: 12,
          paddingBottom: 40
        }}
        ListHeaderComponent={
          <View style={{ gap: 16, marginBottom: 2 }}>
            <ListHeroCard />
            {error ? (
              <View className="rounded-2xl bg-destructive px-4 py-3">
                <Text className="text-sm font-medium text-destructive-foreground">
                  Couldn’t save that change: {error}
                </Text>
              </View>
            ) : null}
            <SectionHeader title="Categories" />
            <CategoryFilter value={category} onChange={setCategory} />
            <SectionHeader
              title="Shopping List"
              trailing={`${pendingItems.length} ${pendingItems.length === 1 ? "item" : "items"}`}
            />
          </View>
        }
        ListEmptyComponent={
          <View className="items-center rounded-3xl border border-dashed border-border py-10">
            <Text className="text-sm text-muted-foreground">
              {category === "All" ? "No pending items." : `No pending ${category.toLowerCase()} items.`}
            </Text>
          </View>
        }
        ListFooterComponent={<CompletedItemCard />}
      />
    </View>
  );
}
