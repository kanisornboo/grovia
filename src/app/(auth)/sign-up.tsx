import { useState } from "react";
import { Link, useRouter } from "expo-router";
import {
  ActivityIndicator,
  Pressable,
  TextInput,
  View
} from "react-native";
import { Text } from "@/components/ui/Text";
import { useAuth, useSignUp } from "@clerk/expo";
import { useThemeColors } from "@/hooks/useThemeColors";

export default function SignUpScreen() {
  const { signUp } = useSignUp();
  const { isLoaded } = useAuth();
  const { mutedForeground, primaryForeground } = useThemeColors();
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
      <View className="flex-1 justify-center bg-background p-6">
        <Text className="text-3xl font-bold text-foreground mb-2">
          Verify your email
        </Text>
        <Text className="mb-6 text-muted-foreground">
          A verification code has been sent to {emailAddress}
        </Text>

        {error ? (
          <Text className="mb-4 rounded-2xl bg-destructive px-4 py-3 text-sm text-destructive-foreground">{error}</Text>
        ) : null}

        <TextInput
          className="font-normal h-14 rounded-full border border-border bg-card px-5 text-base text-foreground mb-4"
          value={code}
          placeholder="Enter verification code"
          placeholderTextColor={mutedForeground}
          onChangeText={setCode}
          keyboardType="numeric"
          autoFocus
        />

        <Pressable
          className={`h-14 items-center justify-center rounded-full bg-primary ${isLoading ? "opacity-50" : ""}`}
          onPress={onVerifyPress}
          disabled={isLoading || !code}
        >
          {isLoading ? (
            <ActivityIndicator color={primaryForeground} />
          ) : (
            <Text className="text-base font-semibold text-primary-foreground">Verify</Text>
          )}
        </Pressable>
      </View>
    );
  }

  return (
    <View className="flex-1 justify-center bg-background p-6">
      <Text className="text-3xl font-bold text-foreground mb-8">
        Create account
      </Text>

      {error ? (
        <Text className="mb-4 rounded-2xl bg-destructive px-4 py-3 text-sm text-destructive-foreground">{error}</Text>
      ) : null}

      <Text className="mb-1.5 ml-2 text-sm font-medium text-foreground">
        Email address
      </Text>
      <TextInput
        className="font-normal h-14 rounded-full border border-border bg-card px-5 text-base text-foreground mb-4"
        autoCapitalize="none"
        value={emailAddress}
        placeholder="Enter email"
        placeholderTextColor={mutedForeground}
        onChangeText={setEmailAddress}
        keyboardType="email-address"
        autoComplete="email"
      />

      <Text className="mb-1.5 ml-2 text-sm font-medium text-foreground">
        Password
      </Text>
      <TextInput
        className="font-normal h-14 rounded-full border border-border bg-card px-5 text-base text-foreground mb-6"
        value={password}
        placeholder="Enter password"
        placeholderTextColor={mutedForeground}
        secureTextEntry
        onChangeText={setPassword}
        autoComplete="new-password"
      />

      <Pressable
        className={`h-14 items-center justify-center rounded-full bg-primary ${
          (!emailAddress || !password || isLoading) ? "opacity-50" : ""
        }`}
        onPress={onSignUpPress}
        disabled={!emailAddress || !password || isLoading}
      >
        {isLoading ? (
          <ActivityIndicator color={primaryForeground} />
        ) : (
          <Text className="text-base font-semibold text-primary-foreground">Continue</Text>
        )}
      </Pressable>

      <View className="flex-row items-center justify-center mt-6">
        <Text className="text-muted-foreground">Already have an account? </Text>
        <Link href="/(auth)/sign-in" asChild>
          <Pressable>
            <Text className="text-brand font-semibold">Sign in</Text>
          </Pressable>
        </Link>
      </View>
    </View>
  );
}
