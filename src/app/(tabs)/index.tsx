import { FlatList, RefreshControl, Text, View } from "react-native";
import { useClerk, useUser } from "@clerk/expo";

import CompletedItemCard from "@/components/list/CompletedItemCard";
import ListHeroCard from "@/components/list/ListHeroCard";
import PendingItemCard from "@/components/list/PendingItemCard";
import TabScreenBackground from "../../components/TabScreenBackground";
import { useGroceryStore } from "@/store/grocery-store";
import { useCallback, useState } from "react";

export default function ListScreen() {
  const { items, loadItems } = useGroceryStore();

  // Filter out any undefined items and get pending items
  const pendingItems = (items ?? []).filter((item) => item && !item.purchased);

  const { user } = useUser();
  const { signOut } = useClerk();
  const [refreshing, setRefreshing] = useState(false);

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
            tintColor="#009966"
            colors={["#009966"]}
          />
        }
        contentContainerStyle={{
          padding: 20,
          gap: 12,
          paddingBottom: 40
        }}
        ListHeaderComponent={
          <View style={{ gap: 14 }}>
            <ListHeroCard />
            <View className="flex-row items-center justify-between px-1">
              <Text className="text-sm font-semibold uppercase tracking-[1px] text-muted-foreground">
                Shopping List
              </Text>
            </View>
          </View>
        }
        ListEmptyComponent={
          <Text className="text-center text-muted-foreground py-8">No pending items.</Text>
        }
        ListFooterComponent={<CompletedItemCard />}
      />
    </View>
  );
}
