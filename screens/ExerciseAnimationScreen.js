import React, { useState, useEffect, useRef } from "react";
import { View, Text, TouchableOpacity, Animated } from "react-native";
import { SCREENS } from "../App";

export default function ExerciseAnimationScreen({ navigate, route }) {
  const exercise = route?.params?.exercise;

  if (!exercise) {
    return (
      <View className="flex-1 justify-center items-center bg-red-100">
        <Text className="text-red-700 font-bold text-lg">
          No exercise data passed!
        </Text>
      </View>
    );
  }

  const scaleAnim = useRef(new Animated.Value(1)).current;
  const [instruction, setInstruction] = useState("Get ready...");
  const [timer, setTimer] = useState(3); // countdown before starting
  const [phase, setPhase] = useState("prepare"); // prepare → inhale → hold → exhale → repeat
  const [cycles, setCycles] = useState(0);

  // Breathing pattern timing (default: 4-7-8)
  const inhaleTime = 4000;
  const holdTime = 7000;
  const exhaleTime = 8000;

  // Pre-start countdown
  useEffect(() => {
    let countdown;
    if (phase === "prepare") {
      countdown = setInterval(() => {
        setTimer((t) => {
          if (t <= 1) {
            clearInterval(countdown);
            startBreathingCycle();
            return 0;
          }
          return t - 1;
        });
      }, 1000);
    }

    return () => clearInterval(countdown);
  }, []);

  const startBreathingCycle = () => {
    setPhase("inhale");
    setInstruction("Inhale slowly...");
    Animated.timing(scaleAnim, {
      toValue: 1.4,
      duration: inhaleTime,
      useNativeDriver: true,
    }).start(() => {
      setPhase("hold");
      setInstruction("Hold...");
      setTimeout(() => {
        setPhase("exhale");
        setInstruction("Exhale gently...");
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: exhaleTime,
          useNativeDriver: true,
        }).start(() => {
          // repeat cycle
          setCycles((c) => {
            if (c >= 2) {
              finishExercise();
            } else {
              startBreathingCycle();
            }
            return c + 1;
          });
        });
      }, holdTime);
    });
  };

  const finishExercise = () => {
    setPhase("done");
    setInstruction("Session Complete ✨");
  };

  return (
    <View
      className="flex-1 justify-center items-center"
      style={{ backgroundColor: "#3b82f6" }}
    >
      {/* Back Button */}
      <TouchableOpacity
        className="absolute top-14 left-6"
        onPress={() => navigate(SCREENS.EXERCISES)}
      >
        <Text className="text-white text-xl">← Back</Text>
      </TouchableOpacity>

      {/* Exercise Name */}
      <Text className="text-white text-3xl font-bold mb-8 mt-6">
        {exercise?.name}
      </Text>

      {/* Animated Breathing Circle */}
      <Animated.View
        style={{ transform: [{ scale: scaleAnim }] }}
        className="w-48 h-48 rounded-full bg-white/20 border-4 border-white/40 justify-center items-center"
      >
        <Text className="text-white text-xl font-semibold">{instruction}</Text>
      </Animated.View>

      {/* Pre-start countdown */}
      {phase === "prepare" && (
        <Text className="text-white mt-6 text-6xl font-bold">{timer}</Text>
      )}

      {/* Cycles */}
      {phase !== "prepare" && phase !== "done" && (
        <Text className="text-white mt-8 text-lg opacity-90">
          Cycle: {cycles + 1} / 3
        </Text>
      )}

      {/* Done Button */}
      {phase === "done" && (
        <TouchableOpacity
          className="mt-10 px-10 py-4 rounded-full"
          style={{ backgroundColor: "#22c55e" }}
          onPress={() => navigate(SCREENS.DASHBOARD)}
        >
          <Text className="text-white font-bold text-xl">Finish</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}
