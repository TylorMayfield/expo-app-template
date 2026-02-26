/**
 * Google Mobile Ads (AdMob) initialization.
 * Requires development build - does not work in Expo Go.
 */
import { Platform } from "react-native";

export async function initAds() {
  if (Platform.OS === "web") return;

  try {
    const mobileAds = (await import("react-native-google-mobile-ads")).default;
    await mobileAds().initialize();
  } catch {
    // AdMob not available (Expo Go or not configured)
  }
}
