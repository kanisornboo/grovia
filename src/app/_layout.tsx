import "../../global.css";

import * as SplashScreen from "expo-splash-screen";

import { DarkTheme, DefaultTheme, ThemeProvider } from "@react-navigation/native";
import {
  Poppins_400Regular,
  Poppins_500Medium,
  Poppins_600SemiBold,
  Poppins_700Bold,
  useFonts
} from "@expo-google-fonts/poppins";

import { ClerkProvider } from "@clerk/expo";
import { KeyboardProvider } from "react-native-keyboard-controller";
import { Stack } from "expo-router";
import { tokenCache } from "@clerk/expo/token-cache";
import { useColorScheme } from "nativewind";
import { themeColors } from "@/hooks/useThemeColors";
import { useEffect } from "react";

const publishableKey = process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY!;

if (!publishableKey) {
  throw new Error("Add your Clerk Publishable Key to the .env file");
}

// React Navigation paints its own background during transitions; match ours so
// there's no white/grey flash between screens.
type NavigationPalette = Pick<
  typeof themeColors.light,
  "brand" | "background" | "card" | "foreground" | "border"
>;

const toNavigationTheme = (base: typeof DefaultTheme, palette: NavigationPalette) => ({
  ...base,
  colors: {
    ...base.colors,
    primary: palette.brand,
    background: palette.background,
    card: palette.card,
    text: palette.foreground,
    border: palette.border
  }
});

const LightNavigationTheme = toNavigationTheme(DefaultTheme, themeColors.light);
const DarkNavigationTheme = toNavigationTheme(DarkTheme, themeColors.dark);

// Prevent the splash screen from auto-hiding before fonts are loaded
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const { colorScheme } = useColorScheme();

  const [fontsLoaded] = useFonts({
    Poppins_400Regular,
    Poppins_500Medium,
    Poppins_600SemiBold,
    Poppins_700Bold
  });

  useEffect(() => {
    if (fontsLoaded) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) {
    return null;
  }

  return (
    <ClerkProvider publishableKey={publishableKey} tokenCache={tokenCache}>
      <KeyboardProvider>
        <ThemeProvider value={colorScheme === "dark" ? DarkNavigationTheme : LightNavigationTheme}>
          <Stack screenOptions={{ headerShown: false }} />
        </ThemeProvider>
      </KeyboardProvider>
    </ClerkProvider>
  );
}
