import { Alert, Pressable, Text, TextInput, View } from "react-native";
import { GroceryCategory, GroceryPriority, useGroceryStore } from "@/store/grocery-store";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

import { FontAwesome6 } from "@expo/vector-icons";
import { useState } from "react";

const categories: GroceryCategory[] = ["Produce", "Dairy", "Bakery", "Pantry", "Snacks"];
const priorities: GroceryPriority[] = ["low", "medium", "high"];

const categoryIcons = {
  Produce: "leaf",
  Dairy: "cow",
  Bakery: "bread-slice",
  Pantry: "box-open",
  Snacks: "cookie-bite"
};

const PlannerFormCard = () => {
  const { addItems, error } = useGroceryStore();
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState<string>("1");
  const [category, setCategory] = useState<GroceryCategory>("Produce");
  const [priority, setPriority] = useState<GroceryPriority>("medium");

  // Determine if the form can be submitted based on required fields
  const canCreate = name.trim().length > 0;

  const handleQuantityChange = (value: string) => {
    // Ensure the quantity is a valid number, default to 1 if not
    const numericValue = parseInt(value, 10);

    // Update the quantity state with a valid number, defaulting to 1 if the input is invalid
    setQuantity(isNaN(numericValue) ? "1" : numericValue.toString());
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
        await addItems({ name: name.trim(), quantity: parseInt(quantity, 10), category, priority });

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
    <SafeAreaProvider>
      <SafeAreaView>
        <View className="rounded-3xl border border-border bg-card p-4">
          <Text className="text-sm font-semibold text-foreground">Add Grocery Item</Text>

          <View className="mt-2 flex-row items-center rounded-md border border-border bg-muted px-4 py-4">
            <FontAwesome6 name={categoryIcons[category]} size={12} color="#5b7567" />
            <TextInput
              className="ml-2 flex-1 text-foreground"
              placeholder="Enter item name..."
              placeholderTextColor="#5b7567"
              value={name}
              onChangeText={setName}
              autoCapitalize="words"
            />
          </View>

          {/* Quantity input field */}
          <View className="mt-2 flex-row items-center rounded-md border border-border bg-muted px-4 py-4">
            <FontAwesome6 name="hashtag" size={12} color="#5b7567" />
            <TextInput
              className="ml-2 flex-1"
              placeholder="1"
              placeholderTextColor="#5b7567"
              value={quantity}
              onChangeText={handleQuantityChange}
              keyboardType="number-pad"
            />
          </View>

          {/* Category selection field */}
          <Text className="mt-4 text-sm font-semibold text-foreground">Category</Text>
          <View className="mt-2 flex-row flex-wrap gap-2">
            {categories.map((option) => {
              const active = option === category;
              return (
                <Pressable
                  key={option}
                  className={`px-4 py-2 rounded-full flex-row items-center justify-center  ${active ? "bg-primary" : "bg-secondary"}`}
                  onPress={() => setCategory(option)}>
                  <FontAwesome6
                    name={categoryIcons[option]}
                    size={12}
                    color={active ? "#fff" : "#486856"}
                  />
                  <Text
                    className={`ml-2 text-sm font-semibold ${active ? "text-foreground" : "text-muted-foreground"}`}>
                    {option}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          {/* Priority selection field */}
          <Text className="mt-4 text-sm font-semibold text-foreground">Priority</Text>
          <View className="mt-2 flex-row gap-2">
            {priorities.map((option) => {
              const active = option === priority;
              const icon =
                option === "high" ? "bolt" : option === "medium" ? "compass" : "seedling";

              return (
                <Pressable
                  key={option}
                  className={`px-4 gap-2 py-2 rounded-full flex-row items-center justify-center  ${active ? "bg-primary" : "bg-secondary"}`}
                  onPress={() => setPriority(option)}>
                  <FontAwesome6 name={icon} size={12} color={active ? "#fff" : "#486856"} />
                  <Text
                    className={`text-sm font-semibold ${active ? "text-foreground" : "text-muted-foreground"}`}>
                    {option}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          {/* Create Item */}
          <Pressable
            className={`mt-4 w-full bg-primary px-4 py-3 rounded-md flex-row items-center justify-center ${canCreate ? "bg-primary" : "bg-secondary"}`}
            onPress={handleAddItem}
            disabled={!canCreate}>
            <FontAwesome6 name="plus" size={12} color="#fff" className="mr-2" />
            <Text className="text-sm font-semibold text-white">Add to Grocery List</Text>
          </Pressable>

          {/* Error message */}
          {error && (
            <View className="mt-3 flex-row items-center gap-2 rounded-md bg-destructive/90 px-4 py-3">
              <FontAwesome6 name="circle-exclamation" size={14} color="#ef4444" />
              <Text className="flex-1 text-sm font-medium text-center">{"error"}</Text>
            </View>
          )}
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

export default PlannerFormCard;
