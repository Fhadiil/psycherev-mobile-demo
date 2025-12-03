import React, { useEffect, useRef, useState } from "react";
import { View, Text, Animated, Image } from "react-native";
import { SCREENS } from "../App";

export default function ConnectScreen({ navigate }) {
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const [status, setStatus] = useState("searching");

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.2,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    ).start();

    setTimeout(() => setStatus("found"), 2000);
    setTimeout(() => setStatus("connected"), 4000);
    setTimeout(() => navigate(SCREENS.DASHBOARD), 5500);
  }, []);

  return (
    <View
      className="flex-1 justify-center items-center"
      style={{ backgroundColor: "#6d28d9" }}
    >
      <Animated.View style={{ transform: [{ scale: pulseAnim }] }}>
        <View className="bg-white/20 p-10 rounded-full">
          <Text className="text-7xl">📡</Text>
        </View>
      </Animated.View>

      <Text className="text-white text-2xl font-bold mt-8">
        {status === "searching" && "Searching for PsycheRev Band..."}
        {status === "found" && "Band Detected!"}
        {status === "connected" && "Connected Successfully!"}
      </Text>
    </View>
  );
}
