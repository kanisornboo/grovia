import { View } from "react-native";
import { Text } from "@/components/ui/Text";

interface SectionHeaderProps {
  title: string;
  /** Small muted label on the right, e.g. "4 items" */
  trailing?: string;
}

const SectionHeader = ({ title, trailing }: SectionHeaderProps) => (
  <View className="flex-row items-center justify-between px-1">
    <Text className="text-lg font-bold text-foreground">{title}</Text>
    {trailing ? <Text className="text-sm text-muted-foreground">{trailing}</Text> : null}
  </View>
);

export default SectionHeader;
