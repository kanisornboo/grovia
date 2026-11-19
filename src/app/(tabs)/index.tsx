import { Text, View } from "react-native";
import { useCallback, useState } from "react";
import { useClerk, useUser } from "@clerk/expo";

import ListHeroCard from "@/components/list/ListHeroCard";
import { ScrollView } from "react-native";
import TabScreenBackground from "../../components/TabScreenBackground";
import { useGroceryStore } from "@/store/grocery-store";

export default function ListScreen() {
  const { items } = useGroceryStore();

  // Calculate the number of pending items in the shopping list
  const pendingItems = items.filter((item) => !item.purchased).length;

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
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{
        padding: 20,
        gap: 20
      }}>
      <TabScreenBackground variant="vibrant" />
      <ListHeroCard />

      <View className="flex-row items-center justify-between px-1">
        <Text className="text-sm font-semibold uppercase tracking-[1px] text-muted-foreground">
          Shopping List
        </Text>
        <Text className="text-sm font-semibold uppercase tracking-[1px] text-muted-foreground">
          {pendingItems} active
        </Text>
      </View>
    </ScrollView>
  );
}
