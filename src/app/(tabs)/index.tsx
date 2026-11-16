import { ActivityIndicator, Pressable, Text, View } from "react-native";
import { useCallback, useState } from "react";
import { useClerk, useUser } from "@clerk/expo";

import { UserButton } from "@clerk/expo/native";

export default function HomeScreen() {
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
    <View className="flex-1 bg-white items-center justify-center p-6">
      <Text className="text-3xl font-bold text-gray-900 mb-2">Welcome!</Text>

      <Text className="text-gray-600 mb-8 text-center">
        You're signed in as{"\n"}
        <Text className="font-semibold text-gray-900">
          {user?.primaryEmailAddress?.emailAddress}
        </Text>
      </Text>

      <Pressable
        className={`bg-red-500 px-8 py-3 rounded-lg ${isLoading ? "opacity-50" : ""}`}
        onPress={handleSignOut}
        disabled={isLoading}>
        {isLoading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text className="text-white font-semibold text-base">Sign out</Text>
        )}
      </Pressable>

      <View>
        <UserButton />
      </View>
    </View>
  );
}
