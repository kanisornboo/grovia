import { Text, TextProps, StyleSheet } from "react-native";

type ThemedTextProps = TextProps & {
  type?: "default" | "title" | "link";
};

export function ThemedText({ style, type = "default", ...rest }: ThemedTextProps) {
  return (
    <Text
      style={[
        styles.default,
        type === "title" && styles.title,
        type === "link" && styles.link,
        style,
      ]}
      {...rest}
    />
  );
}

const styles = StyleSheet.create({
  default: {
    fontSize: 16,
    color: "#000",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#000",
  },
  link: {
    color: "#0a7ea4",
    fontWeight: "600",
  },
});
