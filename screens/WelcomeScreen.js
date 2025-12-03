import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { SCREENS } from "../App";

export default function WelcomeScreen({ navigate }) {
  return (
    <View
      className="flex-1 p-6 justify-center items-center"
      style={{ backgroundColor: "#9333ea" }}
    >
      <View className="items-center">
        <View className="bg-white/20 p-6 rounded-full mb-6">
          <Text className="text-6xl">🧠</Text>
        </View>

        <Text className="text-5xl font-bold text-white text-center mb-4">
          PsycheRev
        </Text>

        <Text className="text-xl text-white text-center px-4 mb-12">
          Your Mental Wellness Companion
        </Text>

        <View className="w-full px-8 mb-8">
          <InfoCard emoji="❤️" text="Real-time stress monitoring" />
          <View className="h-4" />
          <InfoCard emoji="📊" text="Biometric insights" />
          <View className="h-4" />
          <InfoCard emoji="🧠" text="AI-powered guidance" />
        </View>

        <TouchableOpacity
          className="bg-white px-12 py-4 rounded-full shadow-lg"
          onPress={() => navigate(SCREENS.LOGIN)}
        >
          <Text className="text-purple-600 font-bold text-lg">Get Started</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

function InfoCard({ emoji, text }) {
  return (
    <View className="flex-row items-center bg-white/10 p-4 rounded-xl">
      <Text className="text-2xl mr-3">{emoji}</Text>
      <Text className="text-white text-base">{text}</Text>
    </View>
  );
}
