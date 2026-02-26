/**
 * Web stub - Native ads are not supported on web.
 */
import { View, Text } from "react-native";

export function NativeAdCard() {
  return (
    <View className="rounded-lg border border-gray-200 bg-gray-50 p-4">
      <Text className="text-sm text-gray-500">Native ads not supported on web</Text>
    </View>
  );
}
