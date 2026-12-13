import { ActivityIndicator, View } from "react-native";

import { NativeTabs } from "expo-router/native-tabs";
import { Redirect } from "expo-router";
import { useAuth } from "@clerk/expo";
import { useEffect } from "react";
import NotFamilyScreen from "@/components/auth/NotFamilyScreen";
import { useGroceryStore } from "../../store/grocery-store";
import { useLiveSync } from "@/hooks/useLiveSync";
import { useThemeColors } from "@/hooks/useThemeColors";

export default function TabsLayout() {
  const { isSignedIn, isLoaded } = useAuth();
  const { brand, primary } = useThemeColors();
  // Active tab uses the deep-teal primary (pale mint in dark mode)
  const tabTintColor = primary;

  const loadItems = useGroceryStore((state) => state.loadItems);
  const accessDenied = useGroceryStore((state) => state.accessDenied);

  useEffect(() => {
    if (isSignedIn) {
      loadItems();
    }
  }, [isSignedIn, loadItems]);

  // Keep the shared family list fresh while the app is open
  useLiveSync(Boolean(isSignedIn) && !accessDenied);

  if (!isLoaded) {
    return (
      <View className="flex-1 items-center justify-center bg-background">
        <ActivityIndicator size="large" color={brand} />
      </View>
    );
  }

  if (!isSignedIn) {
    return <Redirect href="/(auth)/sign-in" />;
  }

  if (accessDenied) {
    return <NotFamilyScreen />;
  }

  return (
    <NativeTabs
      tintColor={tabTintColor}
      labelStyle={{
        default: { fontFamily: "Poppins_500Medium" },
        selected: { fontFamily: "Poppins_600SemiBold" }
      }}>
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
