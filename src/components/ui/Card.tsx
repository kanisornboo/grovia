import { View, ViewProps } from "react-native";

import { useThemeColors } from "@/hooks/useThemeColors";

/** Rounded white surface with a soft teal-tinted shadow. */
const Card = ({ className, style, ...rest }: ViewProps & { className?: string }) => {
  const { cardShadow } = useThemeColors();

  return (
    <View
      className={`rounded-3xl bg-card ${className ?? ""}`}
      style={[{ boxShadow: cardShadow }, style]}
      {...rest}
    />
  );
};

export default Card;
