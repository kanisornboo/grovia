import { LinearGradient as ExpoLinearGradient, LinearGradientProps as ExpoLinearGradientProps } from "expo-linear-gradient";
import { Pressable, View } from "react-native";
import { Text } from "@/components/ui/Text";

// ============================================================================
// Types
// ============================================================================

type GradientPreset =
  | "primary"
  | "primarySoft"
  | "mint"
  | "mintFresh"
  | "sunset"
  | "ocean"
  | "lavender"
  | "peach"
  | "sky"
  | "aurora"
  | "forest"
  | "coral";

type GradientDirection = "horizontal" | "vertical" | "diagonal" | "diagonalReverse";

interface LinearGradientProps extends Omit<ExpoLinearGradientProps, "colors"> {
  /** Preset gradient theme */
  preset?: GradientPreset;
  /** Custom colors array (overrides preset) */
  colors?: readonly [string, string, ...string[]];
  /** Gradient direction */
  direction?: GradientDirection;
}

interface GradientCardProps extends LinearGradientProps {
  /** Card title */
  title?: string;
  /** Card subtitle */
  subtitle?: string;
  /** Whether to add inner shadow effect */
  elevated?: boolean;
}

interface GradientButtonProps extends Omit<LinearGradientProps, "children"> {
  /** Button label */
  label: string;
  /** onPress handler */
  onPress?: () => void;
  /** Button size */
  size?: "sm" | "md" | "lg";
  /** Whether the button is disabled */
  disabled?: boolean;
  /** Icon component to render before label */
  icon?: React.ReactNode;
}

// ============================================================================
// Gradient Presets
// ============================================================================

const gradientPresets: Record<GradientPreset, readonly [string, string, ...string[]]> = {
  // Primary brand gradients
  primary: ["#0F5154", "#0B3B3E", "#082B2D"],
  primarySoft: ["#1F9EA6", "#2BBFC9", "#1F9EA6"],

  // Mint/Green family
  mint: ["#D9F1EC", "#C9ECE8"],
  mintFresh: ["#D9F1EC", "#E9F6F3", "#F4F8F8"],
  forest: ["#082B2D", "#0F5154", "#1F9EA6"],

  // Warm tones
  sunset: ["#FFE0B2", "#FFD9DE", "#D8CCFF"],
  peach: ["#FFE0B2", "#FFF3A6"],
  coral: ["#FFD9DE", "#FFE0B2", "#FFF3A6"],

  // Cool tones
  ocean: ["#D8EEFF", "#D8CCFF"],
  sky: ["#D8EEFF", "#F4FAF6"],
  lavender: ["#D8CCFF", "#FFD9DE"],

  // Special
  aurora: ["#D8EEFF", "#CFF9D5", "#D8CCFF", "#FFD9DE"]
};

// ============================================================================
// Direction Helpers
// ============================================================================

const getDirectionCoords = (direction: GradientDirection) => {
  switch (direction) {
    case "horizontal":
      return { start: { x: 0, y: 0.5 }, end: { x: 1, y: 0.5 } };
    case "vertical":
      return { start: { x: 0.5, y: 0 }, end: { x: 0.5, y: 1 } };
    case "diagonal":
      return { start: { x: 0, y: 0 }, end: { x: 1, y: 1 } };
    case "diagonalReverse":
      return { start: { x: 1, y: 0 }, end: { x: 0, y: 1 } };
    default:
      return { start: { x: 0, y: 0 }, end: { x: 1, y: 1 } };
  }
};

// ============================================================================
// LinearGradient Component
// ============================================================================

const LinearGradient = ({
  preset = "primary",
  colors,
  direction = "diagonal",
  start,
  end,
  style,
  children,
  className,
  ...rest
}: LinearGradientProps) => {
  const gradientColors = colors ?? gradientPresets[preset];
  const coords = getDirectionCoords(direction);

  return (
    <ExpoLinearGradient
      colors={gradientColors}
      start={start ?? coords.start}
      end={end ?? coords.end}
      style={style}
      className={className}
      {...rest}>
      {children}
    </ExpoLinearGradient>
  );
};

// ============================================================================
// GradientCard Component
// ============================================================================

const GradientCard = ({
  preset = "mint",
  colors,
  direction = "diagonal",
  start,
  end,
  style,
  children,
  className,
  title,
  subtitle,
  elevated = false,
  ...rest
}: GradientCardProps) => {
  const gradientColors = colors ?? gradientPresets[preset];
  const coords = getDirectionCoords(direction);

  return (
    <LinearGradient
      colors={gradientColors}
      start={start ?? coords.start}
      end={end ?? coords.end}
      style={style}
      className={`overflow-hidden rounded-2xl ${elevated ? "shadow-lg" : "shadow-sm"} ${className ?? ""}`}
      {...rest}>
      {/* Inner overlay for depth */}
      <View className="absolute inset-0 bg-white/10" />

      {/* Content */}
      <View className="relative p-5">
        {title && <Text className="text-lg font-semibold text-foreground">{title}</Text>}
        {subtitle && <Text className="mt-1 text-sm text-muted-foreground">{subtitle}</Text>}
        {children}
      </View>
    </LinearGradient>
  );
};

// ============================================================================
// GradientButton Component
// ============================================================================

const GradientButton = ({
  preset = "primary",
  colors,
  direction = "horizontal",
  start,
  end,
  style,
  className,
  label,
  onPress,
  size = "md",
  disabled = false,
  icon,
  ...rest
}: GradientButtonProps) => {
  const gradientColors = colors ?? gradientPresets[preset];
  const coords = getDirectionCoords(direction);

  const sizeStyles = {
    sm: "px-4 py-2",
    md: "px-6 py-3",
    lg: "px-8 py-4"
  };

  const textSizes = {
    sm: "text-sm",
    md: "text-base",
    lg: "text-lg"
  };

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      className={`overflow-hidden rounded-xl ${disabled ? "opacity-50" : "active:opacity-80"}`}
      style={style}>
      <LinearGradient
        colors={gradientColors}
        start={start ?? coords.start}
        end={end ?? coords.end}
        className={`flex-row items-center justify-center gap-2 ${sizeStyles[size]} ${className ?? ""}`}
        {...rest}>
        {icon}
        <Text className={`font-semibold text-primary-foreground ${textSizes[size]}`}>{label}</Text>
      </LinearGradient>
    </Pressable>
  );
};

// ============================================================================
// GradientBackground Component
// ============================================================================

const GradientBackground = ({
  preset = "mintFresh",
  colors,
  direction = "vertical",
  start,
  end,
  style,
  children,
  className,
  ...rest
}: LinearGradientProps) => {
  const gradientColors = colors ?? gradientPresets[preset];
  const coords = getDirectionCoords(direction);

  return (
    <LinearGradient
      colors={gradientColors}
      start={start ?? coords.start}
      end={end ?? coords.end}
      style={[{ flex: 1 }, style]}
      className={className ?? ""}
      {...rest}>
      {children}
    </LinearGradient>
  );
};

// ============================================================================
// Exports
// ============================================================================

export { GradientBackground, GradientButton, GradientCard, gradientPresets };
export type { GradientButtonProps, GradientCardProps, GradientDirection, GradientPreset, LinearGradientProps };
export default LinearGradient;
