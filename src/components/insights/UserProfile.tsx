import { Image, Pressable, View } from "react-native";
import { Text } from "@/components/ui/Text";
import { useClerk, useUser } from "@clerk/expo";

import Card from "@/components/ui/Card";
import { useGroceryStore } from "@/store/grocery-store";
import { FontAwesome6 } from "@expo/vector-icons";
import { useColorScheme } from "nativewind";

const UserProfile = () => {
  const { signOut } = useClerk();
  const reset = useGroceryStore((state) => state.reset);
  const { user } = useUser();
  const { colorScheme } = useColorScheme();
  const isDark = colorScheme === "dark";

  const destructiveColor = isDark ? "hsl(7, 85%, 70%)" : "hsl(6, 74%, 54%)";

  const email = user?.primaryEmailAddress?.emailAddress;
  const displayName = user?.fullName || email?.split("@")[0];

  return (
    <Card className="p-4">
      <View className="flex-row items-center gap-4">
        <View className="size-14 rounded-full overflow-hidden border-2 border-brand">
          <Image source={{ uri: user?.imageUrl }} style={{ width: "100%", height: "100%" }} />
        </View>

        <View className="flex-1">
          <Text className="text-xs font-medium text-muted-foreground">Signed in as</Text>
          <Text className="mt-1 text-lg font-bold text-foreground">{displayName}</Text>
          <Text className="text-sm text-muted-foreground">{email}</Text>
        </View>

        <Pressable
          onPress={async () => {
            await signOut();
            reset();
          }}
          className="size-10 items-center justify-center rounded-full bg-destructive active:bg-destructive/80">
          <FontAwesome6 name="right-from-bracket" size={14} color={destructiveColor} />
        </Pressable>
      </View>
    </Card>
  );
};

export default UserProfile;
