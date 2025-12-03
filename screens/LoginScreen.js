import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { SCREENS } from "../App";

export default function LoginScreen({ navigate, setUser }) {
  const [email, setEmail] = useState("");

  const handleDemo = () => {
    setUser({ name: "Demo User", email: "demo@psyche.com" });
    navigate(SCREENS.CONNECT);
  };

  return (
    <ScrollView className="flex-1 bg-white">
      <View className="p-6 pt-20">
        <Text className="text-4xl font-extrabold text-gray-800 mb-2">
          Welcome Back
        </Text>
        <Text className="text-gray-600 mb-8">
          Sign in to continue your wellness journey
        </Text>

        <Text className="text-gray-700 mb-2 font-medium">Email</Text>
        <TextInput
          className="border border-gray-300 rounded-xl px-4 py-3 mb-6"
          placeholder="you@example.com"
          value={email}
          onChangeText={setEmail}
        />

        <TouchableOpacity
          className="bg-purple-600 py-4 rounded-xl shadow-lg mb-3"
          onPress={() => handleDemo()}
        >
          <Text className="text-white text-center font-bold text-lg">
            Continue in Demo Mode
          </Text>
        </TouchableOpacity>

        <Text className="text-gray-400 text-center mt-4">
          Or enter any email to continue
        </Text>
      </View>
    </ScrollView>
  );
}
