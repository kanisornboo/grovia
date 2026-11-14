import { View, ViewProps, StyleSheet } from "react-native";

export function ThemedView({ style, ...rest }: ViewProps) {
  return <View style={[styles.container, style]} {...rest} />;
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
  },
});
