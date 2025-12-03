import React, { useState } from "react";
import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { SCREENS } from "../App";

export default function SettingsScreen({ navigate, user }) {
  const [notifications, setNotifications] = useState(true);

  return (
    <View className="flex-1 bg-gray-50">
      <View
        className="p-6 pb-8 rounded-b-3xl"
        style={{ backgroundColor: "#1f2937" }}
      >
        <TouchableOpacity onPress={() => navigate(SCREENS.DASHBOARD)}>
          <Text className="text-white text-base mt-10">← Back</Text>
        </TouchableOpacity>
        <Text className="text-white text-3xl font-bold mt-4">Settings</Text>
      </View>

      <ScrollView className="p-6">
        <View className="bg-white p-5 rounded-xl shadow-sm mb-4">
          <Text className="text-gray-800 font-bold text-lg mb-4">Profile</Text>
          <View className="mb-3">
            <Text className="text-gray-600 text-sm">Name</Text>
            <Text className="text-gray-800 text-base font-medium">
              {user?.name || "User"}
            </Text>
          </View>
          <View>
            <Text className="text-gray-600 text-sm">Email</Text>
            <Text className="text-gray-800 text-base font-medium">
              {user?.email || "user@example.com"}
            </Text>
          </View>
        </View>

        <View className="bg-white p-5 rounded-xl shadow-sm mb-4">
          <Text className="text-gray-800 font-bold text-lg mb-4">
            Preferences
          </Text>
          <View className="flex-row justify-between items-center">
            <Text className="text-gray-700">Push Notifications</Text>
            <TouchableOpacity
              className="w-14 h-8 rounded-full p-1"
              style={{ backgroundColor: notifications ? "#9333ea" : "#d1d5db" }}
              onPress={() => setNotifications(!notifications)}
            >
              <View
                className="w-6 h-6 rounded-full bg-white"
                style={{ marginLeft: notifications ? 24 : 0 }}
              />
            </TouchableOpacity>
          </View>
        </View>

        <View className="bg-white p-5 rounded-xl shadow-sm mb-4">
          <Text className="text-gray-800 font-bold text-lg mb-2">About</Text>
          <Text className="text-gray-600">PsycheRev v1.0.0</Text>
          <Text className="text-gray-500 text-sm mt-2">
            Demo Version - Simulation Only
          </Text>
        </View>

        <TouchableOpacity
          className="p-4 rounded-xl mt-4"
          style={{ backgroundColor: "#ef4444" }}
          onPress={() => navigate(SCREENS.WELCOME)}
        >
          <Text className="text-white font-bold text-center">Sign Out</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}
