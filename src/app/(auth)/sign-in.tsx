import { ActivityIndicator, Pressable, Text, View } from "react-native";

import { Image } from "expo-image";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import useAuthSocialAuth from "@/hooks/useAuthSocialAuth";

export default function SignInScreen() {
  const { handleSocialAuth, loadingStrategy } = useAuthSocialAuth();

  const isGoogleClicked = loadingStrategy === "oauth_google";
  const isAppleClicked = loadingStrategy === "oauth_apple";
  const isGithubClicked = loadingStrategy === "oauth_github";

  const isLoading = isGoogleClicked || isAppleClicked || isGithubClicked;

  return (
    <View className="flex-1 bg-primary">
      <SafeAreaView className="flex-1" edges={["top"]}>
        {/* Header with floating elements */}
        <View className="h-48 items-center justify-center px-6">
          {/* Decorative circles - layered with varying opacity for depth */}
          {/* Large background circles */}
          <View className="absolute -left-16 -top-16 h-48 w-48 rounded-full bg-white/5" />
          <View className="absolute -right-20 -top-8 h-56 w-56 rounded-full bg-white/5" />

          {/* Medium accent circles */}
          <View className="absolute -right-6 top-8 h-28 w-28 rounded-full bg-white/10" />
          <View className="absolute left-8 top-2 h-24 w-24 rounded-full bg-white/8" />

          {/* Small highlight circles */}
          <View className="absolute right-20 top-32 h-12 w-12 rounded-full bg-white/15" />
          <View className="absolute left-24 top-36 h-8 w-8 rounded-full bg-white/12" />
          <View className="absolute right-1/3 top-6 h-6 w-6 rounded-full bg-white/20" />

          {/* Hero image */}
          <View className="rounded-full bg-white/10 p-2">
            <Image
              source={require("@/assets/images/auth.png")}
              style={{ width: 180, height: 130 }}
              contentFit="contain"
            />
          </View>
        </View>

        {/* White card */}
        <View className="flex-1 rounded-t-[40px] bg-card px-6 pt-8">
          {/* Heading */}
          <Text className="text-center text-3xl font-bold uppercase tracking-wide text-card-foreground">
            Experience Groceries
          </Text>

          <Text className="mt-2 text-center text-base text-muted-foreground">
            Sign in to continue your shopping journey
          </Text>

          {/* Features */}
          <View className="mt-8 gap-4">
            <View className="flex-row items-center rounded-2xl bg-secondary/50 px-4 py-3">
              <View className="h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                <Ionicons name="list-outline" size={20} color="#22c55e" />
              </View>
              <View className="ml-3 flex-1">
                <Text className="text-sm font-semibold text-card-foreground">
                  Smart Shopping Lists
                </Text>
                <Text className="text-xs text-muted-foreground">
                  Organize and plan your groceries
                </Text>
              </View>
            </View>

            <View className="flex-row items-center rounded-2xl bg-secondary/50 px-4 py-3">
              <View className="h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                <Ionicons name="pricetag-outline" size={20} color="#22c55e" />
              </View>
              <View className="ml-3 flex-1">
                <Text className="text-sm font-semibold text-card-foreground">Best Deals</Text>
                <Text className="text-xs text-muted-foreground">
                  Find discounts at nearby stores
                </Text>
              </View>
            </View>

            <View className="flex-row items-center rounded-2xl bg-secondary/50 px-4 py-3">
              <View className="h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                <Ionicons name="share-social-outline" size={20} color="#22c55e" />
              </View>
              <View className="ml-3 flex-1">
                <Text className="text-sm font-semibold text-card-foreground">
                  Share with Family
                </Text>
                <Text className="text-xs text-muted-foreground">
                  Collaborate on lists in real-time
                </Text>
              </View>
            </View>
          </View>

          {/* Spacer */}
          <View className="flex-1" />

          {/* Social login section */}
          <View className="items-center">
            <Text className="mb-4 text-sm text-muted-foreground">Sign in using</Text>

            <View className="flex-row items-center gap-5">
              {/* Google */}
              <Pressable
                className={`h-14 w-14 items-center justify-center rounded-full border border-border bg-card active:bg-secondary ${isLoading ? "opacity-50" : ""}`}
                onPress={() => handleSocialAuth("oauth_google")}
                disabled={isLoading}>
                {isGoogleClicked ? (
                  <ActivityIndicator size="small" color="#666" />
                ) : (
                  <Image
                    source={require("@/assets/images/google.png")}
                    style={{ width: 24, height: 24 }}
                    contentFit="contain"
                  />
                )}
              </Pressable>

              {/* Apple */}
              <Pressable
                className={`h-14 w-14 items-center justify-center rounded-full bg-foreground active:opacity-90 ${isLoading ? "opacity-50" : ""}`}
                onPress={() => handleSocialAuth("oauth_apple")}
                disabled={isLoading}>
                {isAppleClicked ? (
                  <ActivityIndicator size="small" color="#fff" />
                ) : (
                  <Ionicons name="logo-apple" size={26} color="white" />
                )}
              </Pressable>

              {/* GitHub */}
              <Pressable
                className={`h-14 w-14 items-center justify-center rounded-full border border-border bg-card active:bg-secondary ${isLoading ? "opacity-50" : ""}`}
                onPress={() => handleSocialAuth("oauth_github")}
                disabled={isLoading}>
                {isGithubClicked ? (
                  <ActivityIndicator size="small" color="#666" />
                ) : (
                  <Image
                    source={require("@/assets/images/github.png")}
                    style={{ width: 24, height: 24 }}
                    contentFit="contain"
                  />
                )}
              </Pressable>
            </View>
            {/* Create a Free account or Sign in with social login button. this is CTA button */}
            <Pressable
              className={`h-14 w-full items-center justify-center rounded-full bg-primary active:opacity-90 mt-12 ${isLoading ? "opacity-50" : ""}`}

              onPress={() => {
                // Handle create a free account action
              }}
              disabled={isLoading}>
              <Text className="text-center text-secondary font-medium">
                {isLoading ? "Creating Account..." : "Create a Free Account"}
              </Text>
            </Pressable>
          </View>

          {/* Terms */}
          <Text className="mb-6 mt-6 text-center text-xs leading-5 text-muted-foreground">
            By continuing, you agree to our{" "}
            <Text className="font-medium text-primary">Terms of Service</Text> and{" "}
            <Text className="font-medium text-primary">Privacy Policy</Text>
          </Text>
        </View>
      </SafeAreaView>
    </View>
  );
}
