import "./global.css";
import { StatusBar } from "expo-status-bar";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { useEffect } from "react";
import { initAnalytics } from "./lib/analytics";
import { initAds } from "./lib/ads";
import { initDatabase } from "./lib/database";
import { NativeAdCard } from "./components/NativeAdCard";

export default function App() {
  useEffect(() => {
    initDatabase();
    initAnalytics();
    initAds();
  }, []);

  return (
    <SafeAreaProvider>
      <ScrollView className="flex-1 bg-white">
        <View className="flex-1 items-center justify-center px-4 py-12">
          <Text className="text-xl font-bold text-blue-500">
            Welcome to Expo App Template!
          </Text>
          <Text className="mt-2 text-gray-600">
            Tailwind • Firebase • SQLite • AdMob
          </Text>
          <View className="mt-8 w-full max-w-sm">
            <NativeAdCard />
          </View>
        </View>
        <StatusBar style="auto" />
      </ScrollView>
    </SafeAreaProvider>
  );
}
