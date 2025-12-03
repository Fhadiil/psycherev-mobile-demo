import React, { useState, useEffect, useRef } from "react";
import { View, Text, Animated } from "react-native";
import { SCREENS } from "../App";

export default function ConnectScreen({ navigate }) {
  const [status, setStatus] = useState("searching");
  const pulseAnim = useRef(new Animated.Value(1)).current;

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

    const timer = setTimeout(() => setStatus("found"), 2000);
    const connectTimer = setTimeout(() => setStatus("connected"), 4000);
    const navigateTimer = setTimeout(() => navigate(SCREENS.DASHBOARD), 5000);

    return () => {
      clearTimeout(timer);
      clearTimeout(connectTimer);
      clearTimeout(navigateTimer);
    };
  }, []);

  return (
    <View
      className="flex-1 justify-center items-center p-6"
      style={{ backgroundColor: "#9333ea" }}
    >
      <Animated.View style={{ transform: [{ scale: pulseAnim }] }}>
        <View className="bg-white/20 p-8 rounded-full">
          <Text className="text-7xl">📡</Text>
        </View>
      </Animated.View>

      <Text className="text-white text-2xl font-bold mt-8 text-center">
        {status === "searching" && "Searching for PsycheRev Band..."}
        {status === "found" && "Device Found!"}
        {status === "connected" && "Connected Successfully"}
      </Text>

      {status === "connected" && (
        <View className="mt-6">
          <Text className="text-6xl">✓</Text>
        </View>
      )}

      <View className="mt-12 items-start">
        <StatusItem
          active={status !== "searching"}
          text="Scanning for devices..."
        />
        <View className="h-3" />
        {status !== "searching" && (
          <>
            <StatusItem
              active={status === "connected"}
              text="Establishing connection..."
            />
            <View className="h-3" />
          </>
        )}
        {status === "connected" && (
          <StatusItem active={true} text="Syncing data..." />
        )}
      </View>
    </View>
  );
}

function StatusItem({ active, text }) {
  return (
    <View className="flex-row items-center">
      <View
        className="w-3 h-3 rounded-full mr-3"
        style={{ backgroundColor: active ? "#86efac" : "#fde047" }}
      />
      <Text className="text-white">{text}</Text>
    </View>
  );
}
