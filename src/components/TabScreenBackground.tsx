import { View } from "react-native";

interface TabScreenBackgroundProps {
  variant?: "default" | "minimal" | "vibrant";
}

const TabScreenBackground = ({
  variant = "default",
}: TabScreenBackgroundProps) => {
  if (variant === "minimal") {
    return (
      <>
        <View
          pointerEvents="none"
          className="absolute -left-20 -top-20 h-56 w-56 rounded-full bg-accent/20"
        />
        <View
          pointerEvents="none"
          className="absolute -right-16 top-32 h-48 w-48 rounded-full bg-secondary/15"
        />
      </>
    );
  }

  if (variant === "vibrant") {
    return (
      <>
        {/* Primary accent blob - top left */}
        <View
          pointerEvents="none"
          className="absolute -left-16 -top-16 h-72 w-72 rounded-full bg-accent/40"
        />
        <View
          pointerEvents="none"
          className="absolute -left-24 top-8 h-48 w-48 rounded-full bg-primary/25"
        />

        {/* Secondary blob - top right */}
        <View
          pointerEvents="none"
          className="absolute -right-20 top-16 h-80 w-80 rounded-full bg-secondary/35"
        />
        <View
          pointerEvents="none"
          className="absolute right-8 -top-8 h-32 w-32 rounded-full bg-accent/20"
        />

        {/* Subtle middle accent */}
        <View
          pointerEvents="none"
          className="absolute left-1/3 top-48 h-24 w-24 rounded-full bg-primary/15"
        />
      </>
    );
  }

  // Default variant - balanced and professional
  return (
    <>
      {/* Primary accent blob - top left cluster */}
      <View
        pointerEvents="none"
        className="absolute -left-20 -top-12 h-64 w-64 rounded-full bg-accent/30"
      />
      <View
        pointerEvents="none"
        className="absolute -left-8 top-16 h-40 w-40 rounded-full bg-primary/15"
      />

      {/* Secondary blob - top right cluster */}
      <View
        pointerEvents="none"
        className="absolute -right-16 top-20 h-72 w-72 rounded-full bg-secondary/25"
      />
      <View
        pointerEvents="none"
        className="absolute right-16 -top-4 h-28 w-28 rounded-full bg-accent/15"
      />

      {/* Subtle floating accent */}
      <View
        pointerEvents="none"
        className="absolute left-1/2 top-64 h-20 w-20 rounded-full bg-secondary/10"
      />
    </>
  );
};

export default TabScreenBackground;
