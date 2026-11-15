import { Alert } from "react-native";
import { useSSO } from "@clerk/expo";
import { useState } from "react";

// reference: https://clerk.com/docs/guides/development/custom-flows/authentication/oauth-connections

const useAuthSocialAuth = () => {
  const [loadingStrategy, setLoadingStrategy] = useState<string | null>(null);

  // useSSO hook provides the startSSOFlow function to initiate social authentication flows
  const { startSSOFlow } = useSSO();

  const handleSocialAuth = async (strategy: "oauth_google" | "oauth_github" | "oauth_apple") => {
    // Prevent multiple authentication flows from running simultaneously
    if (loadingStrategy) return;

    // Set the loading strategy to indicate which social auth flow is currently in progress
    setLoadingStrategy(strategy);

    try {
      // Start the social authentication flow with the specified strategy
      const { createdSessionId, setActive } = await startSSOFlow({ strategy });

      // If the social authentication flow did not return a valid session or setActive function, show an error
      if (!createdSessionId || !setActive) {
        Alert.alert("Authentication Error", "Failed to create session with " + strategy);
        return;
      }

      // Activate the session with the created session ID
      await setActive({
        session: createdSessionId
      });

      // Show a success message after successfully activating the session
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
