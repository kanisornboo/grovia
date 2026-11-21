import { FlatList, ScrollView, Text, View } from "react-native";
import { useCallback, useState } from "react";
import { useClerk, useUser } from "@clerk/expo";

import CompletedItemCard from "@/components/list/CompletedItemCard";
import ListHeroCard from "@/components/list/ListHeroCard";
import PendingItemCard from "@/components/list/PendingItemCard";
import TabScreenBackground from "../../components/TabScreenBackground";
import { useGroceryStore } from "@/store/grocery-store";

export default function ListScreen() {
  const { items } = useGroceryStore();

  // Calculate the number of pending items in the shopping list
  const pendingItems = items.filter((item) => !item.purchased);

  console.log({ pendingItems });

  const { user } = useUser();
  const { signOut } = useClerk();
  const [isLoading, setIsLoading] = useState(false);

  const handleSignOut = useCallback(async () => {
    setIsLoading(true);
    try {
      await signOut();
    } catch (err) {
      console.error("Sign out error:", err);
    } finally {
      setIsLoading(false);
    }
  }, [signOut]);

  const handleRefresh = useCallback(() => {
    console.log("Refreshing grocery list items...");
  }, []);

  return (
    <ScrollView
      className="flex-1 bg-background py-4"
      showsVerticalScrollIndicator={true}
      contentContainerStyle={{
        gap: 12
      }}>
      <TabScreenBackground variant="vibrant" />

      {/* Using FlatList for pending items  */}
      <FlatList
        className="flex-1"
        contentInsetAdjustmentBehavior="automatic"
        data={pendingItems}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <PendingItemCard item={item} />}
        contentContainerStyle={{
          padding: 20,
          gap: 12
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
          <Text className="text-center text-muted-foreground">No pending items.</Text>
        }
        ListFooterComponent={<CompletedItemCard />}
      />
    </ScrollView>
  );
}
