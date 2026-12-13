import AnimatedGlow from "@/components/ui/AnimatedGlow";
import { LinearGradient } from "expo-linear-gradient";
import { StyleSheet } from "react-native";
import { useThemeColors } from "@/hooks/useThemeColors";

interface TabScreenBackgroundProps {
  variant?: "default" | "minimal" | "vibrant";
}

/**
 * Soft mint → teal wash with slowly drifting glows.
 * Each glow has its own speed and direction so the motion never looks synced.
 */
const TabScreenBackground = ({ variant = "default" }: TabScreenBackgroundProps) => {
  const { screenGradient } = useThemeColors();

  const gradient = (
    <LinearGradient
      pointerEvents="none"
      colors={screenGradient}
      start={{ x: 0, y: 0 }}
      end={{ x: 0.4, y: 1 }}
      style={StyleSheet.absoluteFill}
    />
  );

  if (variant === "minimal") {
    return (
      <>
        {gradient}
        <AnimatedGlow className="-left-20 -top-20 h-56 w-56 bg-brand/10" duration={10000} />
      </>
    );
  }

  if (variant === "vibrant") {
    return (
      <>
        {gradient}
        <AnimatedGlow
          className="-left-24 -top-24 h-80 w-80 bg-brand/15"
          driftX={36}
          driftY={24}
          duration={9000}
        />
        <AnimatedGlow
          className="-right-24 top-10 h-80 w-80 bg-accent/50"
          driftX={-30}
          driftY={28}
          scaleTo={1.18}
          duration={11000}
          delay={800}
        />
        <AnimatedGlow
          className="left-1/3 top-56 h-28 w-28 bg-highlight/40"
          driftX={40}
          driftY={-20}
          scaleTo={1.3}
          duration={7000}
          delay={400}
        />
      </>
    );
  }

  return (
    <>
      {gradient}
      <AnimatedGlow
        className="-left-20 -top-16 h-72 w-72 bg-brand/10"
        driftX={30}
        driftY={20}
        duration={10000}
      />
      <AnimatedGlow
        className="-right-20 top-24 h-72 w-72 bg-accent/40"
        driftX={-26}
        driftY={24}
        scaleTo={1.15}
        duration={12000}
        delay={600}
      />
    </>
  );
};

export default TabScreenBackground;
