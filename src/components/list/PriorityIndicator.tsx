import { View } from "react-native";
import { Text } from "@/components/ui/Text";
import Animated, {
  ReduceMotion,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming
} from "react-native-reanimated";

import { GroceryItem } from "@/store/grocery-store";
import { useEffect } from "react";

export const priorityConfig = {
  low: {
    bg: "bg-priority-low",
    text: "text-priority-low-foreground",
    dot: "bg-green-500"
  },
  medium: {
    bg: "bg-priority-medium",
    text: "text-priority-medium-foreground",
    dot: "bg-yellow-500"
  },
  high: {
    bg: "bg-priority-high",
    text: "text-priority-high-foreground",
    dot: "bg-red-500"
  }
};

export const PulsingDot = ({ priority }: { priority: "low" | "medium" | "high" }) => {
  const scale = useSharedValue(1);
  const opacity = useSharedValue(1);

  useEffect(() => {
    if (priority === "high") {
      scale.value = withRepeat(
        withSequence(withTiming(1.5, { duration: 600 }), withTiming(1, { duration: 600 })),
        -1,
        false,
        () => {},
        ReduceMotion.Never
      );
      opacity.value = withRepeat(
        withSequence(withTiming(0.4, { duration: 600 }), withTiming(1, { duration: 600 })),
        -1,
        false,
        () => {},
        ReduceMotion.Never
      );
    } else if (priority === "medium") {
      scale.value = withRepeat(
        withSequence(withTiming(1.3, { duration: 800 }), withTiming(1, { duration: 800 })),
        -1,
        false,
        () => {},
        ReduceMotion.Never
      );
    }
  }, [priority]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value
  }));

  const dotColor = priorityConfig[priority].dot;

  return (
    <View className="relative size-3 items-center justify-center">
      {priority === "high" && (
        <Animated.View
          className={`absolute size-3 rounded-full ${dotColor} opacity-40`}
          style={animatedStyle}
        />
      )}
      <Animated.View
        className={`size-2 rounded-full ${dotColor}`}
        style={priority !== "low" ? animatedStyle : undefined}
      />
    </View>
  );
};

const PriorityIndicator = ({ item }: { item: GroceryItem }) => {
  return (
    <View
      className={`flex-row items-center gap-1.5 px-2 py-1 rounded-full ${priorityConfig[item.priority].bg}`}>
      <PulsingDot priority={item.priority} />
      <Text className={`text-[10px] font-bold uppercase tracking-wide ${priorityConfig[item.priority].text}`}>
        {item.priority}
      </Text>
    </View>
  );
};

export default PriorityIndicator;
