import { Pressable, StyleSheet, View } from "react-native";
import { useClerk, useUser } from "@clerk/expo";

import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";
import { Text } from "@/components/ui/Text";
import { brandPalette } from "@/hooks/useThemeColors";
import { useGroceryStore } from "@/store/grocery-store";
import { StatusBar } from "expo-status-bar";

/**
 * Shown when someone signs in with an account that isn't on the family list
 * (FAMILY_EMAILS on the server). The API refuses their requests either way;
 * this just explains what happened and lets them switch accounts.
 */
const NotFamilyScreen = () => {
  const { signOut } = useClerk();
  const { user } = useUser();
  const reset = useGroceryStore((state) => state.reset);

  const email = user?.primaryEmailAddress?.emailAddress;

  const handleSwitchAccount = async () => {
    await signOut();
    reset();
  };

  return (
    <View className="flex-1">
      {/* Light status bar text on the dark-teal background */}
      <StatusBar style="light" />
      <LinearGradient
        colors={brandPalette.gradient}
        start={{ x: 0.2, y: 0 }}
        end={{ x: 0.8, y: 1 }}
        style={StyleSheet.absoluteFill}
      />

      <SafeAreaView className="flex-1 justify-center px-6">
        <View className="items-center">
          <View className="size-20 items-center justify-center rounded-full bg-white/10">
            <Ionicons name="people-outline" size={36} color={brandPalette.mint} />
          </View>

          <Text className="mt-6 text-center text-[28px] font-bold leading-9 text-white">
            This account isn’t on{"\n"}the family list
          </Text>

          <Text className="mt-3 text-center text-sm leading-6 text-white/70">
            Grovia is just for our family’s shared grocery list.
            {email ? (
              <>
                {"\n"}Ask whoever manages the app to add{" "}
                <Text className="font-semibold text-white">{email}</Text>, or sign in with another
                account.
              </>
            ) : (
              "\nAsk whoever manages the app to add you, or sign in with another account."
            )}
          </Text>
        </View>

        <Pressable
          accessibilityRole="button"
          className="mt-10 h-14 flex-row items-center justify-center gap-2 rounded-full active:opacity-90"
          style={{ backgroundColor: brandPalette.surface }}
          onPress={handleSwitchAccount}>
          <Ionicons name="swap-horizontal" size={18} color={brandPalette.ink} />
          <Text className="text-base font-semibold" style={{ color: brandPalette.ink }}>
            Sign in with another account
          </Text>
        </Pressable>
      </SafeAreaView>
    </View>
  );
};

export default NotFamilyScreen;
