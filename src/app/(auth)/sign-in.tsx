import { ActivityIndicator, Pressable, StyleSheet, View } from "react-native";
import { Text } from "@/components/ui/Text";

import AnimatedGlow from "@/components/ui/AnimatedGlow";
import GroceryCartHero from "@/components/auth/GroceryCartHero";
import { Image } from "expo-image";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { brandPalette } from "@/hooks/useThemeColors";
import useAuthSocialAuth from "@/hooks/useAuthSocialAuth";

const INK = brandPalette.ink;

export default function SignInScreen() {
  const { handleSocialAuth, loadingStrategy } = useAuthSocialAuth();

  const isGoogleClicked = loadingStrategy === "oauth_google";
  const isAppleClicked = loadingStrategy === "oauth_apple";
  const isGithubClicked = loadingStrategy === "oauth_github";

  const isLoading = isGoogleClicked || isAppleClicked || isGithubClicked;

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

      {/* Ambient glows — slowly drifting */}
      <AnimatedGlow
        className="-right-24 -top-16 h-72 w-72 bg-white/5"
        driftX={-34}
        driftY={30}
        duration={10000}
      />
      <AnimatedGlow
        className="-left-28 top-1/2 h-64 w-64 bg-brand/20"
        driftX={44}
        driftY={-26}
        scaleTo={1.2}
        duration={12000}
        delay={500}
      />
      <AnimatedGlow
        className="-bottom-20 right-0 h-56 w-56 bg-highlight/10"
        driftX={-30}
        driftY={-20}
        scaleTo={1.15}
        duration={9000}
        delay={1200}
      />

      <SafeAreaView className="flex-1 px-6" edges={["top", "bottom"]}>
        {/* Wordmark + headline */}
        <View className="items-center pt-6">
          <Text className="text-lg font-bold tracking-[4px]" style={{ color: brandPalette.mint }}>
            GROVIA
          </Text>
          <Text className="mt-5 text-center text-[34px] font-bold leading-[42px] text-white">
            Plan your list.{"\n"}Shop with ease.
          </Text>
          <Text className="mt-3 text-center text-sm leading-5 text-white/70">
            Add items by category and priority,{"\n"}then tick them off as you shop.
          </Text>
        </View>

        {/* Hero */}
        <View className="flex-1 items-center justify-center">
          <GroceryCartHero />
        </View>

        {/* Actions */}
        <View className="gap-3 pb-2">
          <Pressable
            accessibilityRole="button"
            className={`h-14 flex-row items-center justify-center gap-3 rounded-full active:opacity-90 ${isLoading ? "opacity-60" : ""}`}
            style={{ backgroundColor: brandPalette.surface }}
            onPress={() => handleSocialAuth("oauth_google")}
            disabled={isLoading}>
            {isGoogleClicked ? (
              <ActivityIndicator size="small" color={INK} />
            ) : (
              <>
                <Image
                  source={require("@/assets/images/google.png")}
                  style={{ width: 20, height: 20 }}
                  contentFit="contain"
                />
                <Text className="text-base font-semibold" style={{ color: INK }}>
                  Continue with Google
                </Text>
              </>
            )}
          </Pressable>

          <View className="flex-row gap-3">
            <Pressable
              accessibilityRole="button"
              className={`h-14 flex-1 flex-row items-center justify-center gap-2 rounded-full bg-black active:opacity-90 ${isLoading ? "opacity-60" : ""}`}
              onPress={() => handleSocialAuth("oauth_apple")}
              disabled={isLoading}>
              {isAppleClicked ? (
                <ActivityIndicator size="small" color="#fff" />
              ) : (
                <>
                  <Ionicons name="logo-apple" size={20} color="white" />
                  <Text className="text-base font-semibold text-white">Apple</Text>
                </>
              )}
            </Pressable>

            <Pressable
              accessibilityRole="button"
              className={`h-14 flex-1 flex-row items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 active:bg-white/20 ${isLoading ? "opacity-60" : ""}`}
              onPress={() => handleSocialAuth("oauth_github")}
              disabled={isLoading}>
              {isGithubClicked ? (
                <ActivityIndicator size="small" color="#fff" />
              ) : (
                <>
                  <Ionicons name="logo-github" size={20} color="white" />
                  <Text className="text-base font-semibold text-white">GitHub</Text>
                </>
              )}
            </Pressable>
          </View>

          <Text className="mt-2 text-center text-xs leading-5 text-white/55">
            By continuing, you agree to our{" "}
            <Text className="font-semibold text-white/80">Terms of Service</Text> and{" "}
            <Text className="font-semibold text-white/80">Privacy Policy</Text>
          </Text>
        </View>
      </SafeAreaView>
    </View>
  );
}
