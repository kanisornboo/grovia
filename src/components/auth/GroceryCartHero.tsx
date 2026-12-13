import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming
} from "react-native-reanimated";
import Svg, { Circle, Line, Path } from "react-native-svg";
import { Text as RNText, View } from "react-native";

import { Text } from "@/components/ui/Text";
import { brandPalette } from "@/hooks/useThemeColors";
import { useEffect } from "react";

const WIDTH = 300;
const HEIGHT = 260;

// Basket geometry (in the 300×260 canvas)
const TOP_Y = 92;
const BOTTOM_Y = 192;
const TOP_LEFT = 58;
const TOP_RIGHT = 282;
const BOTTOM_LEFT = 84;
const BOTTOM_RIGHT = 258;

const leftEdgeAt = (y: number) =>
  TOP_LEFT + ((y - TOP_Y) / (BOTTOM_Y - TOP_Y)) * (BOTTOM_LEFT - TOP_LEFT);
const rightEdgeAt = (y: number) =>
  TOP_RIGHT - ((y - TOP_Y) / (BOTTOM_Y - TOP_Y)) * (TOP_RIGHT - BOTTOM_RIGHT);

const verticalBars = Array.from({ length: 7 }, (_, i) => (i + 1) / 8);
const horizontalBars = [117, 142, 167];

/** Produce piled into the cart: back row first, front row last. */
const produce: { emoji: string; left: number; top: number; size: number; rotate?: number }[] = [
  { emoji: "🥬", left: 62, top: 18, size: 62, rotate: -12 },
  { emoji: "🥖", left: 146, top: 0, size: 70, rotate: 28 },
  { emoji: "🥛", left: 222, top: 16, size: 56, rotate: 8 },
  { emoji: "🥦", left: 106, top: 40, size: 56 },
  { emoji: "🍅", left: 180, top: 50, size: 50 },
  { emoji: "🍌", left: 226, top: 60, size: 48, rotate: -20 },
  { emoji: "🥕", left: 70, top: 70, size: 48, rotate: -30 },
  { emoji: "🍎", left: 128, top: 82, size: 46 },
  { emoji: "🧀", left: 178, top: 88, size: 44, rotate: 10 },
  // lower layer, seen through the mesh
  { emoji: "🍊", left: 96, top: 116, size: 42 },
  { emoji: "🥑", left: 146, top: 124, size: 40, rotate: -10 },
  { emoji: "🍆", left: 196, top: 116, size: 42, rotate: 25 }
];

const RIM = "#EEF5F4";
const WIRE = "rgba(220, 231, 230, 0.55)";

/** Gentle up-and-down float (skipped when the system "Reduce Motion" setting is on). */
const useFloat = (distance: number, duration: number) => {
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = withRepeat(
      withTiming(1, { duration, easing: Easing.inOut(Easing.sin) }),
      -1,
      true
    );
  }, [duration, progress]);

  return useAnimatedStyle(() => ({
    transform: [{ translateY: -progress.value * distance }]
  }));
};

/** Illustrated grocery cart for the welcome screen, with a floating promo badge. */
const GroceryCartHero = () => {
  const cartFloat = useFloat(8, 2800);
  const badgeFloat = useFloat(5, 2200);

  return (
  <Animated.View style={[{ width: WIDTH, height: HEIGHT }, cartFloat]}>
    {/* Soft glow behind the cart */}
    <View
      pointerEvents="none"
      className="absolute rounded-full bg-white/10"
      style={{ width: 240, height: 240, left: 40, top: 0 }}
    />

    {/* Groceries (drawn before the basket so the wire mesh sits on top) */}
    {produce.map(({ emoji, left, top, size, rotate = 0 }) => (
      <RNText
        key={emoji}
        allowFontScaling={false}
        style={{
          position: "absolute",
          left,
          top,
          fontSize: size,
          lineHeight: size * 1.15,
          transform: [{ rotate: `${rotate}deg` }]
        }}>
        {emoji}
      </RNText>
    ))}

    {/* Cart */}
    <Svg
      width={WIDTH}
      height={HEIGHT}
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      style={{ position: "absolute", left: 0, top: 0 }}>
      {/* Handle and frame */}
      <Line x1={12} y1={58} x2={36} y2={58} stroke="#24292B" strokeWidth={10} strokeLinecap="round" />
      <Path d="M 36 58 L 62 92" stroke={RIM} strokeWidth={5} strokeLinecap="round" fill="none" />

      {/* Basket */}
      <Path
        d={`M ${TOP_LEFT} ${TOP_Y} L ${TOP_RIGHT} ${TOP_Y} L ${BOTTOM_RIGHT} ${BOTTOM_Y} L ${BOTTOM_LEFT} ${BOTTOM_Y} Z`}
        stroke={RIM}
        strokeWidth={5}
        strokeLinejoin="round"
        fill="rgba(255, 255, 255, 0.08)"
      />
      {verticalBars.map((t) => (
        <Line
          key={`v${t}`}
          x1={TOP_LEFT + t * (TOP_RIGHT - TOP_LEFT)}
          y1={TOP_Y}
          x2={BOTTOM_LEFT + t * (BOTTOM_RIGHT - BOTTOM_LEFT)}
          y2={BOTTOM_Y}
          stroke={WIRE}
          strokeWidth={2}
        />
      ))}
      {horizontalBars.map((y) => (
        <Line
          key={`h${y}`}
          x1={leftEdgeAt(y)}
          y1={y}
          x2={rightEdgeAt(y)}
          y2={y}
          stroke={WIRE}
          strokeWidth={2}
        />
      ))}
      <Line x1={52} y1={TOP_Y} x2={288} y2={TOP_Y} stroke={RIM} strokeWidth={7} strokeLinecap="round" />

      {/* Base and wheels */}
      <Path
        d={`M ${BOTTOM_LEFT} ${BOTTOM_Y} L 74 222 L 262 222`}
        stroke="#C9D6D5"
        strokeWidth={5}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      {[96, 246].map((cx) => (
        <Circle key={cx} cx={cx} cy={238} r={12} fill="#24292B" stroke="#8FA3A2" strokeWidth={3} />
      ))}
    </Svg>

    {/* Floating promo badge — bobs on its own rhythm */}
    <Animated.View className="absolute" style={[{ right: -6, bottom: 46 }, badgeFloat]}>
      <View
        className="rounded-2xl px-3.5 py-2.5"
        style={{
          backgroundColor: brandPalette.lime,
          boxShadow: "0px 8px 20px rgba(0, 0, 0, 0.18)",
          transform: [{ rotate: "-6deg" }]
        }}>
        <Text className="text-[15px] font-bold" style={{ color: brandPalette.limeInk }}>
          Track progress
        </Text>
        <Text className="text-xs" style={{ color: brandPalette.limeInk }}>
          as you shop
        </Text>
      </View>
    </Animated.View>
  </Animated.View>
  );
};

export default GroceryCartHero;
