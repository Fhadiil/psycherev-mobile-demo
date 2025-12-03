import React from "react";
import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { SCREENS } from "../App";

export default function InsightsScreen({ navigate }) {
  const insights = [
    {
      title: "Morning Stress Pattern",
      description:
        "Your stress levels tend to spike between 9-11 AM. Consider short breaks during this time.",
    },
    {
      title: "Excellent Recovery",
      description:
        "Your heart rate variability improved by 15% this week. Keep up the good work!",
    },
    {
      title: "Sleep Impact",
      description:
        "Days with 7+ hours of sleep show 30% lower stress scores. Prioritize rest tonight.",
    },
  ];

  return (
    <View className="flex-1 bg-gray-50">
      <View
        className="p-6 pb-8 rounded-b-3xl"
        style={{ backgroundColor: "#9333ea" }}
      >
        <TouchableOpacity onPress={() => navigate(SCREENS.DASHBOARD)}>
          <Text className="text-white text-base mt-10">← Back</Text>
        </TouchableOpacity>
        <Text className="text-white text-3xl font-bold mt-4">AI Insights</Text>
        <Text className="text-white mt-2 opacity-80">
          Personalized wellness guidance
        </Text>
      </View>

      <ScrollView className="p-6">
        {insights.map((insight, index) => (
          <View key={index} className="bg-white p-5 rounded-xl shadow-sm mb-4">
            <View className="flex-row items-center mb-2">
              <Text className="text-2xl mr-3">🧠</Text>
              <Text className="text-gray-800 font-bold text-lg flex-1">
                {insight.title}
              </Text>
            </View>
            <Text className="text-gray-600 leading-6">
              {insight.description}
            </Text>
          </View>
        ))}

        <View className="bg-purple-50 p-5 rounded-xl mt-4">
          <Text className="text-purple-800 font-bold text-lg mb-2">
            💡 Today's Recommendation
          </Text>
          <Text className="text-gray-700 leading-6">
            Try the 4-7-8 breathing technique when you feel stressed. It
            activates your parasympathetic nervous system.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}
