import ClearCompletedButton from "@/components/insights/ClearCompletedButton";
import InsightsCategorySection from "@/components/insights/InsightsCategorySection";
import InsightsPrioritySection from "@/components/insights/InsightsPrioritySection";
import InsightsStateSection from "@/components/insights/InsightsStateSection";
import { ScrollView } from "react-native";
import TabScreenBackground from "@/components/TabScreenBackground";
import UserProfile from "@/components/insights/UserProfile";

const InsightsScreen = () => {
  return (
    <ScrollView
      className="flex-1 bg-background py-4"
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ padding: 20, gap: 14 }}
      contentInsetAdjustmentBehavior="automatic">
      <TabScreenBackground />

      <UserProfile />
      <InsightsStateSection />
      <InsightsCategorySection />
      <InsightsPrioritySection />
      <ClearCompletedButton />
    </ScrollView>
  );
};

export default InsightsScreen;
