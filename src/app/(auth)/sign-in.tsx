import { useCallback, useState } from "react";
import { Link, useRouter } from "expo-router";
import {
  ActivityIndicator,
  Pressable,
  Text,
  TextInput,
  View
} from "react-native";
import { useAuth, useSignIn } from "@clerk/expo";

export default function SignInScreen() {
  const { signIn } = useSignIn();
  const { isLoaded } = useAuth();
  const router = useRouter();

  const [emailAddress, setEmailAddress] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const onSignInPress = useCallback(async () => {
    if (!isLoaded || !signIn) return;

    setIsLoading(true);
    setError("");

    try {
      const result = await signIn.create({
        identifier: emailAddress,
        password
      });

      if (result.error) {
        setError(result.error.message || "Sign in failed. Please try again.");
        return;
      }

      // Sign in successful, the auth state will update automatically
      router.replace("/(home)");
    } catch (err: any) {
      const message = err?.errors?.[0]?.longMessage || err?.message || "Sign in failed. Please try again.";
      setError(message);
    } finally {
      setIsLoading(false);
    }
  }, [isLoaded, signIn, router, emailAddress, password]);

  if (!isLoaded) {
    return (
      <View className="flex-1 items-center justify-center">
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <View className="flex-1 bg-white p-6 justify-center">
      <Text className="text-3xl font-bold text-gray-900 mb-8">
        Sign in
      </Text>

      {error ? (
        <Text className="text-red-500 mb-4">{error}</Text>
      ) : null}

      <Text className="text-sm font-medium text-gray-700 mb-1">
        Email address
      </Text>
      <TextInput
        className="border border-gray-300 rounded-lg px-4 py-3 text-base bg-gray-50 mb-4"
        autoCapitalize="none"
        value={emailAddress}
        placeholder="Enter email"
        placeholderTextColor="#9CA3AF"
        onChangeText={setEmailAddress}
        keyboardType="email-address"
        autoComplete="email"
      />

      <Text className="text-sm font-medium text-gray-700 mb-1">
        Password
      </Text>
      <TextInput
        className="border border-gray-300 rounded-lg px-4 py-3 text-base bg-gray-50 mb-6"
        value={password}
        placeholder="Enter password"
        placeholderTextColor="#9CA3AF"
        secureTextEntry
        onChangeText={setPassword}
        autoComplete="password"
      />

      <Pressable
        className={`bg-blue-600 py-3 rounded-lg items-center ${
          (!emailAddress || !password || isLoading) ? "opacity-50" : ""
        }`}
        onPress={onSignInPress}
        disabled={!emailAddress || !password || isLoading}
      >
        {isLoading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text className="text-white font-semibold text-base">Sign in</Text>
        )}
      </Pressable>

      <View className="flex-row items-center justify-center mt-6">
        <Text className="text-gray-600">Don't have an account? </Text>
        <Link href="/(auth)/sign-up" asChild>
          <Pressable>
            <Text className="text-blue-600 font-semibold">Sign up</Text>
          </Pressable>
        </Link>
      </View>
    </View>
  );
}
