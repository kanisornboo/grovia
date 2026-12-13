import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withTiming
} from "react-native-reanimated";
import { StyleProp, ViewStyle } from "react-native";

import { useEffect } from "react";

interface AnimatedGlowProps {
  /** Size, position and color classes, e.g. "-left-20 -top-16 h-72 w-72 bg-brand/10" */
  className?: string;
  style?: StyleProp<ViewStyle>;
  /** How far the glow drifts (px) at the end of each sway */
  driftX?: number;
  driftY?: number;
  /** Scale at the end of each "breath" */
  scaleTo?: number;
  /** One sway in ms; the loop goes there and back */
  duration?: number;
  delay?: number;
}

/**
 * A soft circular glow that slowly drifts and breathes forever.
 * Runs on the UI thread. With the system "Reduce Motion" setting on,
 * Reanimated doesn't start the loop, so the glow simply stays still.
 */
const AnimatedGlow = ({
  className,
  style,
  driftX = 24,
  driftY = 16,
  scaleTo = 1.12,
  duration = 9000,
  delay = 0
}: AnimatedGlowProps) => {
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = withDelay(
      delay,
      withRepeat(withTiming(1, { duration, easing: Easing.inOut(Easing.sin) }), -1, true)
    );
  }, [delay, duration, progress]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: progress.value * driftX },
      { translateY: progress.value * driftY },
      { scale: 1 + progress.value * (scaleTo - 1) }
    ]
  }));

  return (
    <Animated.View
      pointerEvents="none"
      className={`absolute rounded-full ${className ?? ""}`}
      style={[style, animatedStyle]}
    />
  );
};

export default AnimatedGlow;
