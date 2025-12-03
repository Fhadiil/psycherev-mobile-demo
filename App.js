import React, { useState } from "react";
import { SafeAreaView } from "react-native";
import WelcomeScreen from "./screens/WelcomeScreen";
import LoginScreen from "./screens/LoginScreen";
import ConnectScreen from "./screens/ConnectScreen";
import DashboardScreen from "./screens/DashboardScreen";
import InsightsScreen from "./screens/InsightsScreen";
import ExercisesScreen from "./screens/ExercisesScreen";
import TrendsScreen from "./screens/TrendsScreen";
import SettingsScreen from "./screens/SettingsScreen";
import ExerciseAnimationScreen from "./screens/ExerciseAnimationScreen";

export const SCREENS = {
  WELCOME: "welcome",
  LOGIN: "login",
  CONNECT: "connect",
  DASHBOARD: "dashboard",
  INSIGHTS: "insights",
  EXERCISES: "exercises",
  TRENDS: "trends",
  SETTINGS: "settings",
  EXERCISE_ANIMATION: "exercise_animation",
};

export default function App() {
  const [currentScreen, setCurrentScreen] = useState(SCREENS.WELCOME);
  const [user, setUser] = useState(null);

  const [routeParams, setRouteParams] = useState({});

  const navigate = (screen, params = {}) => {
    setRouteParams(params);
    setCurrentScreen(screen);
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case SCREENS.WELCOME:
        return <WelcomeScreen navigate={navigate} />;
      case SCREENS.LOGIN:
        return <LoginScreen navigate={navigate} setUser={setUser} />;
      case SCREENS.CONNECT:
        return <ConnectScreen navigate={navigate} />;
      case SCREENS.DASHBOARD:
        return <DashboardScreen navigate={navigate} user={user} />;
      case SCREENS.INSIGHTS:
        return <InsightsScreen navigate={navigate} />;
      case SCREENS.EXERCISES:
        return <ExercisesScreen navigate={navigate} />;
      case SCREENS.TRENDS:
        return <TrendsScreen navigate={navigate} />;
      case SCREENS.SETTINGS:
        return <SettingsScreen navigate={navigate} user={user} />;
      case SCREENS.EXERCISE_ANIMATION:
        return (
          <ExerciseAnimationScreen
            navigate={navigate}
            route={{ params: routeParams }}
          />
        );

      default:
        return <WelcomeScreen navigate={navigate} />;
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-50">{renderScreen()}</SafeAreaView>
  );
}
