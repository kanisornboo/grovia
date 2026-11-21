import { Text, View } from "react-native";

import { useGroceryStore } from "@/store/grocery-store";

const ListHeroCard = () => {
  const { items } = useGroceryStore();

  // Calculate the number of completed items
  const completedCount = items.filter((item) => item.purchased).length;

  // Calculate the number of remaining items
  // how does it work? It subtracts the number of completed items from the total number of items to get the remaining count.
  const remainingCount = items.length - completedCount;

  // Calculate the number of pending items
  const pendingCount = remainingCount;

  // Calculate the completion rate as a percentage of completed items
  const completionRate = items.length > 0 ? (completedCount / items.length) * 100 : 0; // Percentage of completed items

  return (
    <>
      <View>
        {/* display date */}
        <Text className="text-sm text-muted-foreground font-semibold">
          {/* Wednesday, 18 November 2026 */}
          {new Date().toLocaleDateString(undefined, {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
          })}
        </Text>

        {/* Text white only in dark mode */}
        {/* <Text className="text-lg font-bold dark:text-white">Shopping List Progress</Text> */}
        <Text className="text-2xl font-bold dark:text-white text-green-800">
          Your Grocery List Progress
        </Text>
      </View>
      <View className="rounded-3xl bg-primary p-5">
        <Text className="text-xs uppercase tracking-[1px] text-primary-foreground/60">
          Your progress
        </Text>

        <View className="flex-row justify-between items-center ">
          <Text className="text-white text-lg font-bold">
            {completedCount} out of {items.length} completed
          </Text>
          <Text className="text-white text-lg font-bold"> {completionRate.toFixed()}%</Text>
        </View>

        <View className="mt-4 overflow-hidden rounded-full bg-white/50">
          <View
            className="h-2 w-full bg-secondary rounded-full"
            style={{ width: `${completionRate}%` }}
          />
        </View>
        <Text className="text-white mt-2 text-xs">{pendingCount} items remaining</Text>
      </View>
    </>
  );
};

export default ListHeroCard;
