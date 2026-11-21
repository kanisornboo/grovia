import { useClerk, useUser } from "@clerk/expo";
import { useCallback, useState } from "react";
import { Text, View } from "react-native";

import CompletedItemCard from "@/components/list/CompletedItemCard";
import ListHeroCard from "@/components/list/ListHeroCard";
import PendingItemCard from "@/components/list/PendingItemCard";
import { useGroceryStore } from "@/store/grocery-store";
import { ScrollView } from "react-native";
import TabScreenBackground from "../../components/TabScreenBackground";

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

  return (
    <ScrollView
      className="flex-1 bg-background py-4"
      showsVerticalScrollIndicator={true}
      contentContainerStyle={{
        padding: 20,
        gap: 12
      }}>
      <TabScreenBackground variant="vibrant" />
      <ListHeroCard />

      <View className="flex-row items-center justify-between px-1">
        <Text className="text-sm font-semibold uppercase tracking-[1px] text-muted-foreground">
          Shopping List
        </Text>
        {/* <Text className="text-sm font-semibold uppercase tracking-[1px] text-muted-foreground"> */}

        {/* </Text> */}
      </View>

      {pendingItems.map((item) => (
        <PendingItemCard key={item.id} item={item} />
      ))}

      <CompletedItemCard />
    </ScrollView>
  );
}
