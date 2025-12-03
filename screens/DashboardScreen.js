import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Dimensions,
} from "react-native";
import { SCREENS } from "../App";
import { LineChart } from "react-native-chart-kit";

const screenWidth = Dimensions.get("window").width;
const randomBetween = (min, max) => Math.random() * (max - min) + min;

export default function DashboardScreen({ navigate, user }) {
  const [hrData, setHrData] = useState([70, 72, 76, 80, 78, 74]);
  const [stressData, setStressData] = useState([40, 45, 50, 55, 60, 50]);
  const [heartRate, setHeartRate] = useState(72);
  const [eda, setEda] = useState(0.3);
  const [temp, setTemp] = useState(36.5);
  const [stressScore, setStressScore] = useState(45);
  const [alert, setAlert] = useState(null);

  useEffect(() => {
    const interval = setInterval(() => {
      const newHR = randomBetween(65, 120);
      const newEDA = randomBetween(0.1, 0.8);
      const newTemp = randomBetween(35.5, 37.8);
      const newStress = randomBetween(20, 90);

      setHeartRate(Math.round(newHR));
      setEda(parseFloat(newEDA.toFixed(2)));
      setTemp(parseFloat(newTemp.toFixed(1)));
      setStressScore(Math.round(newStress));

      setHrData((prev) => [...prev.slice(1), Math.round(newHR)]);
      setStressData((prev) => [...prev.slice(1), Math.round(newStress)]);

      // Alerts
      if (newHR > 100 || newStress > 70 || newEDA > 0.7) {
        setAlert({
          type: newHR > 100 ? "heart_rate" : newStress > 70 ? "stress" : "eda",
          message:
            newHR > 100
              ? "Elevated heart rate detected"
              : newStress > 70
              ? "High stress level detected"
              : "EDA spike detected",
        });
      } else {
        setAlert(null);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const getStressColor = () => {
    if (stressScore < 40) return "#22c55e";
    if (stressScore < 70) return "#eab308";
    return "#ef4444";
  };

  return (
    <View className="flex-1 bg-gray-50">
      <ScrollView>
        <View
          className="p-6 pb-12 rounded-b-3xl mt-10"
          style={{ backgroundColor: "#9333ea" }}
        >
          <View className="flex-row justify-between items-center mb-6">
            <View>
              <Text className="text-white text-sm opacity-80">
                Welcome back,
              </Text>
              <Text className="text-white text-2xl font-bold">
                {user?.name || "User"}
              </Text>
            </View>
            <TouchableOpacity onPress={() => navigate(SCREENS.SETTINGS)}>
              <Text className="text-3xl">⚙️</Text>
            </TouchableOpacity>
          </View>

          <View className="bg-white/20 p-4 rounded-2xl">
            <Text className="text-white text-sm opacity-80 mb-2">
              Current Stress Level
            </Text>
            <Text className="text-white text-4xl font-bold mb-3">
              {stressScore}
            </Text>
            <View className="flex-row h-2 rounded-full bg-white/20">
              <View
                className="h-2 rounded-full"
                style={{
                  width: `${stressScore}%`,
                  backgroundColor: getStressColor(),
                }}
              />
            </View>
          </View>
        </View>

        {alert && (
          <View className="mx-6 mt-4 bg-red-100 border border-red-400 p-4 rounded-xl flex-row items-center">
            <Text className="text-2xl mr-3">⚡</Text>
            <Text className="text-red-700 flex-1 font-medium">
              {alert.message}
            </Text>
          </View>
        )}

        <View className="p-6">
          <Text className="text-gray-800 text-xl font-bold mb-4">
            Vital Signs
          </Text>

          <MetricCard
            emoji="❤️"
            label="Heart Rate"
            value={heartRate}
            unit="bpm"
            bgColor="#fee2e2"
            textColor="#ef4444"
          />
          <View className="h-4" />

          <MetricCard
            emoji="📊"
            label="EDA Level"
            value={eda}
            unit="μS"
            bgColor="#dbeafe"
            textColor="#3b82f6"
          />
          <View className="h-4" />

          <MetricCard
            emoji="🌡️"
            label="Skin Temp"
            value={temp}
            unit="°C"
            bgColor="#ffedd5"
            textColor="#f97316"
          />

          <Text className="text-lg font-bold mt-6">
            Last 10 Seconds — Heart Rate
          </Text>
          <LineChart
            data={{ labels: [], datasets: [{ data: hrData }] }}
            width={screenWidth * 0.9}
            height={180}
            chartConfig={chartConfig}
            style={{ borderRadius: 16, marginVertical: 8 }}
          />

          <Text className="text-lg font-bold mt-6">Stress Trend</Text>
          <LineChart
            data={{ labels: [], datasets: [{ data: stressData }] }}
            width={screenWidth * 0.9}
            height={180}
            chartConfig={chartConfig}
            style={{ borderRadius: 16, marginVertical: 8 }}
          />
        </View>

        <View className="px-6 pb-6">
          <TouchableOpacity
            className="p-4 rounded-xl shadow-md mb-3"
            style={{ backgroundColor: "#9333ea" }}
            onPress={() => navigate(SCREENS.INSIGHTS)}
          >
            <Text className="text-white font-bold text-center text-lg">
              View AI Insights
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            className="p-4 rounded-xl shadow-md mb-3"
            style={{ backgroundColor: "#3b82f6" }}
            onPress={() => navigate(SCREENS.EXERCISES)}
          >
            <Text className="text-white font-bold text-center text-lg">
              Start Calming Exercise
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            className="p-4 rounded-xl shadow-md"
            style={{ backgroundColor: "#22c55e" }}
            onPress={() => navigate(SCREENS.TRENDS)}
          >
            <Text className="text-white font-bold text-center text-lg">
              View Trends
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

function MetricCard({ emoji, label, value, unit, bgColor, textColor }) {
  return (
    <View
      className="p-4 rounded-xl flex-row items-center"
      style={{ backgroundColor: bgColor }}
    >
      <Text className="text-3xl mr-4">{emoji}</Text>
      <View className="flex-1">
        <Text className="text-gray-600 text-sm">{label}</Text>
        <Text className="text-2xl font-bold" style={{ color: textColor }}>
          {value} <Text className="text-base">{unit}</Text>
        </Text>
      </View>
    </View>
  );
}

const chartConfig = {
  backgroundColor: "#fff",
  backgroundGradientFrom: "#fff",
  backgroundGradientTo: "#fff",
  decimalPlaces: 0,
  color: () => `#6d28d9`,
  labelColor: () => "#666",
};
