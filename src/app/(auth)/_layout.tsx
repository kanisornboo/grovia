import { ActivityIndicator, View } from "react-native";
import { Redirect, Stack } from "expo-router";

import { useAuth } from "@clerk/expo";
import { useThemeColors } from "@/hooks/useThemeColors";

export default function AuthRoutesLayout() {
  const { isSignedIn, isLoaded } = useAuth();
  const { brand } = useThemeColors();

  if (!isLoaded) {
    return (
      <View className="flex-1 items-center justify-center bg-background">
        <ActivityIndicator size="large" color={brand} />
      </View>
    );
  }

  if (isSignedIn) {
    return <Redirect href="/(tabs)" />;
  }

  return <Stack screenOptions={{ headerShown: false }} />;
}
