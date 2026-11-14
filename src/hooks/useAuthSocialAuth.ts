import { useSSO } from "@clerk/expo";
import { useState } from "react";
import { Alert } from "react-native";

// reference: https://clerk.com/docs/guides/development/custom-flows/authentication/oauth-connections

const useAuthSocialAuth = () => {
  const [loadingStrategy, setLoadingStrategy] = useState<string | null>(null);
  const { startSSOFlow } = useSSO();

  const handleSocialAuth = async (strategy: "oauth_google" | "oauth_github" | "oauth_apple") => {
    // Prevent multiple authentication flows from running simultaneously
    if (loadingStrategy) return;

    setLoadingStrategy(strategy);

    try {
      const { createdSessionId, setActive } = await startSSOFlow({ strategy });
      if (!createdSessionId || !setActive) {
        Alert.alert("Authentication Error", "Failed to create session with " + strategy);
        return;
      }

      await setActive({
        session: createdSessionId
      });
      Alert.alert("Authentication Success", "Successfully authenticated with " + strategy);
    } catch (error) {
      console.error("Authentication Error:", error);
      Alert.alert("Authentication Error", "Failed to authenticate with " + strategy);
    } finally {
      setLoadingStrategy(null);
    }
  };

  return { handleSocialAuth, loadingStrategy };
};

export default useAuthSocialAuth;
