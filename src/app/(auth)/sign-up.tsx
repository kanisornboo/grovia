import { useState } from "react";
import { Link, useRouter } from "expo-router";
import {
  ActivityIndicator,
  Pressable,
  Text,
  TextInput,
  View
} from "react-native";
import { useAuth, useSignUp } from "@clerk/expo";

export default function SignUpScreen() {
  const { signUp } = useSignUp();
  const { isLoaded } = useAuth();
  const router = useRouter();

  const [emailAddress, setEmailAddress] = useState("");
  const [password, setPassword] = useState("");
  const [pendingVerification, setPendingVerification] = useState(false);
  const [code, setCode] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const onSignUpPress = async () => {
    if (!isLoaded || !signUp) return;

    setIsLoading(true);
    setError("");

    try {
      const { error: signUpError } = await signUp.password({ emailAddress, password });
      if (signUpError) {
        setError(signUpError.message || "Sign up failed. Please try again.");
        return;
      }

      const { error: sendError } = await signUp.verifications.sendEmailCode();
      if (sendError) {
        setError(sendError.message || "Failed to send verification code.");
        return;
      }

      setPendingVerification(true);
    } catch (err: any) {
      const message = err?.errors?.[0]?.longMessage || err?.message || "Sign up failed. Please try again.";
      setError(message);
    } finally {
      setIsLoading(false);
    }
  };

  const onVerifyPress = async () => {
    if (!isLoaded || !signUp) return;

    setIsLoading(true);
    setError("");

    try {
      const { error: verifyError } = await signUp.verifications.verifyEmailCode({ code });
      if (verifyError) {
        setError(verifyError.message || "Verification failed. Please try again.");
        return;
      }

      const { error: finalizeError } = await signUp.finalize();
      if (finalizeError) {
        setError(finalizeError.message || "Could not complete sign up.");
        return;
      }

      // Sign up complete, auth state will update automatically
      router.replace("/(home)");
    } catch (err: any) {
      const message = err?.errors?.[0]?.longMessage || err?.message || "Verification failed. Please try again.";
      setError(message);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isLoaded) {
    return (
      <View className="flex-1 items-center justify-center">
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (pendingVerification) {
    return (
      <View className="flex-1 bg-white p-6 justify-center">
        <Text className="text-3xl font-bold text-gray-900 mb-2">
          Verify your email
        </Text>
        <Text className="text-gray-600 mb-6">
          A verification code has been sent to {emailAddress}
        </Text>

        {error ? (
          <Text className="text-red-500 mb-4">{error}</Text>
        ) : null}

        <TextInput
          className="border border-gray-300 rounded-lg px-4 py-3 text-base bg-gray-50 mb-4"
          value={code}
          placeholder="Enter verification code"
          placeholderTextColor="#9CA3AF"
          onChangeText={setCode}
          keyboardType="numeric"
          autoFocus
        />

        <Pressable
          className={`bg-blue-600 py-3 rounded-lg items-center ${isLoading ? "opacity-50" : ""}`}
          onPress={onVerifyPress}
          disabled={isLoading || !code}
        >
          {isLoading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text className="text-white font-semibold text-base">Verify</Text>
          )}
        </Pressable>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-white p-6 justify-center">
      <Text className="text-3xl font-bold text-gray-900 mb-8">
        Create account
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
        autoComplete="new-password"
      />

      <Pressable
        className={`bg-blue-600 py-3 rounded-lg items-center ${
          (!emailAddress || !password || isLoading) ? "opacity-50" : ""
        }`}
        onPress={onSignUpPress}
        disabled={!emailAddress || !password || isLoading}
      >
        {isLoading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text className="text-white font-semibold text-base">Continue</Text>
        )}
      </Pressable>

      <View className="flex-row items-center justify-center mt-6">
        <Text className="text-gray-600">Already have an account? </Text>
        <Link href="/(auth)/sign-in" asChild>
          <Pressable>
            <Text className="text-blue-600 font-semibold">Sign in</Text>
          </Pressable>
        </Link>
      </View>
    </View>
  );
}
