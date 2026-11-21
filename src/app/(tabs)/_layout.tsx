import { ActivityIndicator, View } from "react-native";

import { NativeTabs } from "expo-router/native-tabs";
import { Redirect } from "expo-router";
import { useAuth } from "@clerk/expo";
import { useColorScheme } from "nativewind";
import { useEffect } from "react";
import { useGroceryStore } from "../../store/grocery-store";

export default function TabsLayout() {
  const { isSignedIn, isLoaded } = useAuth();
  const { colorScheme } = useColorScheme();
  const isDarkMode = colorScheme === "dark";
  const tabTintColor = isDarkMode ? "#ffffff" : "#000000";

  const { loadItems, items } = useGroceryStore();
  // const remainingItems = items.filter((item) => !item.purchased).length;

  if (!isLoaded) {
    return (
      <View className="flex-1 items-center justify-center bg-white">
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (!isSignedIn) {
    return <Redirect href="/(auth)/sign-in" />;
  }

  useEffect(() => {
    loadItems();
  }, []);

  return (
    <NativeTabs tintColor={tabTintColor}>
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Label>List</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          sf={{
            default: "list.bullet.clipboard",
            selected: "list.bullet.clipboard.fill"
          }}
          md="list"
        />

        {/* <NativeTabs.Trigger.Badge>{remainingItems.toString()}</NativeTabs.Trigger.Badge> */}
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="planner">
        <NativeTabs.Trigger.Icon
          sf={{
            default: "plus.circle",
            selected: "plus.circle.fill"
          }}
          md="add"
        />
        <NativeTabs.Trigger.Label>Planner</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="insights">
        <NativeTabs.Trigger.Icon
          sf={{
            default: "chart.bar",
            selected: "chart.bar.fill"
          }}
          md="analytics"
        />
        <NativeTabs.Trigger.Label>Insights</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
