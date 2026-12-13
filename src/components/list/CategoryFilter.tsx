import { Pressable, ScrollView, View } from "react-native";
import { Text } from "@/components/ui/Text";

import { GroceryCategory } from "@/store/grocery-store";
import { CategoryTile } from "./CategoryBadge";
import { LayoutGrid } from "lucide-react-native";
import { useThemeColors } from "@/hooks/useThemeColors";

export type CategoryFilterValue = GroceryCategory | "All";

const options: CategoryFilterValue[] = ["All", "Produce", "Dairy", "Bakery", "Pantry", "Snacks"];

interface CategoryFilterProps {
  value: CategoryFilterValue;
  onChange: (value: CategoryFilterValue) => void;
}

/** Horizontal chip row; the active chip fills teal. */
const CategoryFilter = ({ value, onChange }: CategoryFilterProps) => {
  const { cardShadow, foreground } = useThemeColors();

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      // bleed to the screen edges, keep chips aligned with content
      style={{ marginHorizontal: -20 }}
      contentContainerStyle={{ paddingHorizontal: 20, paddingVertical: 6, gap: 10 }}>
      {options.map((option) => {
        const active = option === value;
        return (
          <Pressable
            key={option}
            onPress={() => onChange(option)}
            className={`h-12 flex-row items-center gap-2 rounded-2xl pl-1.5 pr-4 ${active ? "bg-brand" : "bg-card"}`}
            style={{ boxShadow: active ? undefined : cardShadow }}>
            {option === "All" ? (
              <View
                className={`size-9 items-center justify-center rounded-xl ${active ? "bg-white/25" : "bg-secondary"}`}>
                <LayoutGrid size={16} color={active ? "#fff" : foreground} />
              </View>
            ) : (
              <CategoryTile category={option} size="sm" />
            )}
            <Text
              className={`text-sm font-semibold ${active ? "text-brand-foreground" : "text-foreground"}`}>
              {option}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
};

export default CategoryFilter;
