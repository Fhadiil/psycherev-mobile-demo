import React, { useState } from "react";
import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { SCREENS } from "../App";

export default function ExercisesScreen({ navigate }) {
  const [selectedExercise, setSelectedExercise] = useState(null);

  const exercises = [
    {
      id: 1,
      name: "4-7-8 Breathing",
      duration: "5 min",
      description: "Inhale for 4, hold for 7, exhale for 8",
    },
    {
      id: 2,
      name: "Body Scan",
      duration: "10 min",
      description: "Progressive muscle relaxation technique",
    },
    {
      id: 3,
      name: "Grounding 5-4-3-2-1",
      duration: "3 min",
      description: "Engage your 5 senses to reduce anxiety",
    },
    {
      id: 4,
      name: "Guided Meditation",
      duration: "15 min",
      description: "Mindfulness meditation for inner peace",
    },
  ];

  return (
    <View className="flex-1 bg-gray-50">
      <View
        className="p-6 pb-8 rounded-b-3xl"
        style={{ backgroundColor: "#3b82f6" }}
      >
        <TouchableOpacity onPress={() => navigate(SCREENS.DASHBOARD)}>
          <Text className="text-white text-base mt-10">← Back</Text>
        </TouchableOpacity>
        <Text className="text-white text-3xl font-bold mt-4">
          Calming Exercises
        </Text>
        <Text className="text-white mt-2 opacity-80">
          Find your moment of peace
        </Text>
      </View>

      <ScrollView className="p-6">
        {exercises.map((exercise) => (
          <TouchableOpacity
            key={exercise.id}
            className="bg-white p-5 rounded-xl shadow-sm mb-4"
            onPress={() => setSelectedExercise(exercise)}
          >
            <View className="flex-row justify-between items-center mb-2">
              <Text className="text-gray-800 font-bold text-lg flex-1">
                {exercise.name}
              </Text>
              <Text className="text-blue-600 font-medium">
                {exercise.duration}
              </Text>
            </View>
            <Text className="text-gray-600">{exercise.description}</Text>
          </TouchableOpacity>
        ))}

        {selectedExercise && (
          <View className="bg-blue-50 p-5 rounded-xl border border-blue-200 mt-4">
            <Text className="text-blue-800 font-bold text-lg mb-3">
              Starting: {selectedExercise.name}
            </Text>
            <Text className="text-gray-700 mb-4">
              Get comfortable and follow the guided instructions...
            </Text>
            <TouchableOpacity
              onPress={() =>
                navigate(SCREENS.EXERCISE_ANIMATION, {
                  exercise: selectedExercise,
                })
              }
              className="py-3 rounded-lg"
              style={{ backgroundColor: "#3b82f6" }}
            >
              <Text className="text-white font-bold text-center">
                Begin Exercise
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </View>
  );
}
