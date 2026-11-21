import { Image, View } from "react-native";

import { GradientBackground } from "../ui/LinearGradient";

const PlannerHeroImage = () => {
  return (
    <View className="flex-1 items-center justify-center overflow-hidden rounded-[30px] border border-border bg-card">
      <Image
        source={require("@/assets/images/pastel-grocer-planning-calendar.png")}
        className="h-56 w-full"
        resizeMode="cover"
      />
      <GradientBackground
        colors={["rgba(0,0,0,0.2)", "transparent"]}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 1 }}
        style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0 }}
      />
    </View>
  );
};

export default PlannerHeroImage;
