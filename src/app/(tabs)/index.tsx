import { FlatList, Text, View } from "react-native";
import { useClerk, useUser } from "@clerk/expo";

import CompletedItemCard from "@/components/list/CompletedItemCard";
import ListHeroCard from "@/components/list/ListHeroCard";
import PendingItemCard from "@/components/list/PendingItemCard";
import TabScreenBackground from "../../components/TabScreenBackground";
import { useGroceryStore } from "@/store/grocery-store";
import { useState } from "react";

export default function ListScreen() {
  const { items } = useGroceryStore();

  // Filter out any undefined items and get pending items
  const pendingItems = (items ?? []).filter((item) => item && !item.purchased);

  const { user } = useUser();
  const { signOut } = useClerk();
  const [isLoading, setIsLoading] = useState(false);

  // const handleSignOut = useCallback(async () => {
  //   setIsLoading(true);
  //   try {
  //     await signOut();
  //   } catch (err) {
  //     console.error("Sign out error:", err);
  //   } finally {
  //     setIsLoading(false);
  //   }
  // }, [signOut]);

  // const handleRefresh = useCallback(() => {
  //   console.log("Refreshing grocery list items...");
  // }, []);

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
