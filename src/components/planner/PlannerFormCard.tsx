import { Alert, Pressable, TextInput, View } from "react-native";
import { Text } from "@/components/ui/Text";
import { GroceryCategory, GroceryPriority, useGroceryStore } from "@/store/grocery-store";

import Card from "@/components/ui/Card";
import { CategoryTile } from "@/components/list/CategoryBadge";
import { FontAwesome6 } from "@expo/vector-icons";
import { useState } from "react";
import { useColorScheme } from "nativewind";
import { useThemeColors } from "@/hooks/useThemeColors";

const categories: GroceryCategory[] = ["Produce", "Dairy", "Bakery", "Pantry", "Snacks"];
const priorities: GroceryPriority[] = ["low", "medium", "high"];

const PlannerFormCard = () => {
  const { addItems, error } = useGroceryStore();
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState<string>("1");
  const [category, setCategory] = useState<GroceryCategory>("Produce");
  const [priority, setPriority] = useState<GroceryPriority>("medium");
  const { colorScheme } = useColorScheme();
  const isDark = colorScheme === "dark";
  const { primaryForeground } = useThemeColors();

  const mutedIconColor = isDark ? "hsl(185, 10%, 65%)" : "hsl(200, 8%, 45%)";
  const inactiveTextColor = isDark ? "hsl(180, 20%, 85%)" : "hsl(200, 15%, 20%)";
  const destructiveIconColor = isDark ? "hsl(7, 85%, 70%)" : "hsl(6, 74%, 54%)";

  // Determine if the form can be submitted based on required fields
  const canCreate = name.trim().length > 0;

  // Turns whatever is in the field into a whole number from 1 to 99 (empty or 0 becomes 1)
  const parseQuantity = (value: string) => {
    const numericValue = parseInt(value, 10);
    return isNaN(numericValue) ? 1 : Math.min(99, Math.max(1, numericValue));
  };

  const handleQuantityChange = (value: string) => {
    // Keep digits only (max 2) and allow an empty field while typing,
    // so the default "1" can be deleted and replaced
    setQuantity(value.replace(/[^0-9]/g, "").slice(0, 2));
  };

  // When the field loses focus, fill in a valid number again
  const handleQuantityBlur = () => {
    setQuantity(parseQuantity(quantity).toString());
  };

  const handleAddItem = async () => {
    try {
      if (canCreate) {
        console.log({
          name,
          quantity,
          category,
          priority
        });
        await addItems({ name: name.trim(), quantity: parseQuantity(quantity), category, priority });

        Alert.alert("Success", "Item added successfully");

        // reset the form fields after successfully adding an item
        setName("");
        setQuantity("1");
        setCategory("Produce");
        setPriority("medium");
      }
    } catch (error) {
      console.error("Failed to add item:", error);
      setName("");
      setQuantity("1");
      setCategory("Produce");
      setPriority("medium");
    }
  };

  return (
    <Card className="p-5">
      <Text className="text-lg font-bold text-foreground">Add Grocery Item</Text>
      <Text className="mt-0.5 text-sm text-muted-foreground">What do you need to pick up?</Text>

      {/* Item name */}
      <View className="mt-4 h-14 flex-row items-center rounded-full border border-border bg-card px-5">
        <FontAwesome6 name="magnifying-glass" size={13} color={mutedIconColor} />
        <TextInput
          className="font-normal ml-3 flex-1 text-base text-foreground"
          placeholder="Enter item name..."
          placeholderTextColor={mutedIconColor}
          value={name}
          onChangeText={setName}
          autoCapitalize="words"
        />
      </View>

      {/* Quantity input field */}
      <View className="mt-3 h-14 flex-row items-center rounded-full border border-border bg-card px-5">
        <FontAwesome6 name="hashtag" size={13} color={mutedIconColor} />
        <TextInput
          className="font-normal ml-3 flex-1 text-base text-foreground"
          placeholder="1"
          placeholderTextColor={mutedIconColor}
          value={quantity}
          onChangeText={handleQuantityChange}
          onBlur={handleQuantityBlur}
          selectTextOnFocus
          maxLength={2}
          keyboardType="number-pad"
        />
        <Text className="text-sm text-muted-foreground">units</Text>
      </View>

      {/* Category selection field */}
      <Text className="mt-6 text-base font-bold text-foreground">Category</Text>
      <View className="mt-3 flex-row flex-wrap gap-2">
        {categories.map((option) => {
          const active = option === category;
          return (
            <Pressable
              key={option}
              className={`h-12 flex-row items-center gap-2 rounded-2xl pl-1.5 pr-4 ${active ? "bg-brand" : "bg-secondary/70"}`}
              onPress={() => setCategory(option)}>
              <CategoryTile category={option} size="sm" />
              <Text
                className={`text-sm font-semibold ${active ? "text-brand-foreground" : "text-secondary-foreground"}`}>
                {option}
              </Text>
            </Pressable>
          );
        })}
      </View>

      {/* Priority selection field — segmented control */}
      <Text className="mt-6 text-base font-bold text-foreground">Priority</Text>
      <View className="mt-3 flex-row rounded-full bg-secondary/70 p-1">
        {priorities.map((option) => {
          const active = option === priority;
          const icon =
            option === "high" ? "bolt" : option === "medium" ? "compass" : "seedling";

          return (
            <Pressable
              key={option}
              className={`h-11 flex-1 flex-row items-center justify-center gap-2 rounded-full ${active ? "bg-brand" : ""}`}
              onPress={() => setPriority(option)}>
              <FontAwesome6 name={icon} size={12} color={active ? "#fff" : inactiveTextColor} />
              <Text
                className={`text-sm font-semibold capitalize ${active ? "text-brand-foreground" : "text-secondary-foreground"}`}>
                {option}
              </Text>
            </Pressable>
          );
        })}
      </View>

      {/* Create Item */}
      <Pressable
        className={`mt-6 h-14 w-full flex-row items-center justify-center rounded-full ${canCreate ? "bg-primary active:opacity-90" : "bg-secondary"}`}
        onPress={handleAddItem}
        disabled={!canCreate}>
        <FontAwesome6 name="plus" size={13} color={canCreate ? primaryForeground : inactiveTextColor} />
        <Text
          className={`ml-2 text-base font-semibold ${canCreate ? "text-primary-foreground" : "text-secondary-foreground"}`}>
          Add to Grocery List
        </Text>
      </Pressable>

      {/* Error message */}
      {error && (
        <View className="mt-4 flex-row items-center gap-3 rounded-2xl bg-destructive px-4 py-3">
          <FontAwesome6 name="circle-exclamation" size={14} color={destructiveIconColor} />
          <Text className="flex-1 text-sm font-medium text-destructive-foreground">{error}</Text>
        </View>
      )}
    </Card>
  );
};

export default PlannerFormCard;
