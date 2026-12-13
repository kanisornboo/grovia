import { View } from "react-native";
import { Text } from "@/components/ui/Text";

import { LinearGradient } from "expo-linear-gradient";
import { ShoppingBag } from "lucide-react-native";
import { useGroceryStore } from "@/store/grocery-store";
import { brandPalette, useThemeColors } from "@/hooks/useThemeColors";

const ListHeroCard = () => {
  const { items } = useGroceryStore();
  const { cardShadow, foreground } = useThemeColors();

  // Filter out any undefined items
  const validItems = (items ?? []).filter(Boolean);

  const completedCount = validItems.filter((item) => item.purchased).length;
  const pendingCount = validItems.length - completedCount;
  const completionRate = validItems.length > 0 ? (completedCount / validItems.length) * 100 : 0;

  return (
    <View className="gap-5">
      {/* Header: date + title, bag pill with pending count */}
      <View className="flex-row items-center justify-between">
        <View className="flex-1 pr-3">
          <Text className="text-xs font-medium text-muted-foreground">
            {new Date().toLocaleDateString(undefined, {
              weekday: "long",
              day: "numeric",
              month: "long"
            })}
          </Text>
          <Text className="mt-0.5 text-2xl font-bold text-foreground">My Grocery List</Text>
        </View>

        <View
          className="h-11 flex-row items-center gap-2 rounded-full bg-card px-4"
          style={{ boxShadow: cardShadow }}>
          <ShoppingBag size={16} color={foreground} />
          <Text className="text-sm font-bold text-foreground">
            {String(pendingCount).padStart(2, "0")}
          </Text>
        </View>
      </View>

      {/* Promo-style progress banner */}
      <LinearGradient
        colors={brandPalette.gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{
          borderRadius: 28,
          padding: 20,
          overflow: "hidden",
          borderWidth: 1,
          borderColor: "rgba(255,255,255,0.08)"
        }}>
        {/* Decorative glows */}
        <View
          pointerEvents="none"
          className="absolute -right-12 -top-12 h-44 w-44 rounded-full bg-white/10"
        />
        <View
          pointerEvents="none"
          className="absolute -bottom-16 right-16 h-32 w-32 rounded-full bg-brand/25"
        />

        <View className="flex-row items-center">
          <View className="flex-1 pr-3">
            <View className="self-start rounded-full bg-white/15 px-3 py-1">
              <Text className="text-[11px] font-bold" style={{ color: brandPalette.mint }}>
                {completedCount} of {validItems.length} done
              </Text>
            </View>

            <Text className="mt-3 text-[22px] font-bold leading-7 text-white">
              Your shopping,{"\n"}on track
            </Text>

            <View className="mt-4 self-start rounded-full bg-highlight px-5 py-2.5">
              <Text className="text-sm font-semibold text-highlight-foreground">
                {pendingCount} {pendingCount === 1 ? "item" : "items"} left
              </Text>
            </View>
          </View>

          {/* Completion ring */}
          <View className="size-28 items-center justify-center rounded-full border-[6px] border-white/15 bg-white/10">
            <Text className="text-2xl font-bold text-white">{completionRate.toFixed()}%</Text>
            <Text className="text-[11px] font-medium text-white/60">complete</Text>
          </View>
        </View>

        {/* Progress track */}
        <View className="mt-5 h-1.5 overflow-hidden rounded-full bg-white/15">
          <View className="h-1.5 rounded-full bg-highlight" style={{ width: `${completionRate}%` }} />
        </View>
      </LinearGradient>
    </View>
  );
};

export default ListHeroCard;
