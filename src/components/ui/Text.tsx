import { Text as RNText, TextProps } from "react-native";

const WEIGHT_CLASS = /(^|\s|:)font-(normal|medium|semibold|bold|extrabold)\b/;

/**
 * Drop-in replacement for React Native's Text that renders in Poppins.
 * Uses Poppins Regular unless the className already sets a weight
 * (font-medium / font-semibold / font-bold — see tailwind.config.js).
 */
export const Text = ({ className, ...props }: TextProps & { className?: string }) => {
  const fontClass = className && WEIGHT_CLASS.test(className) ? "" : "font-normal ";
  return <RNText className={`${fontClass}${className ?? ""}`} {...props} />;
};

export default Text;
