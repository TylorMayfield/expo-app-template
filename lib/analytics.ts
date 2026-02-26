/**
 * Firebase Analytics initialization and helpers.
 * Requires google-services.json and GoogleService-Info.plist for native builds.
 */
import { Platform } from "react-native";

type AnalyticsModule = typeof import("@react-native-firebase/analytics").default;
let analytics: AnalyticsModule | null = null;

export async function initAnalytics() {
  if (Platform.OS === "web") return;

  try {
    const firebaseAnalytics = await import("@react-native-firebase/analytics");
    analytics = firebaseAnalytics.default;
  } catch {
    // Firebase not configured (missing config files or Expo Go)
  }
}

export function logEvent(name: string, params?: Record<string, unknown>) {
  analytics?.().logEvent(name, params);
}

export function logScreenView(screenName: string, screenClass?: string) {
  analytics?.().logScreenView({
    screen_name: screenName,
    screen_class: screenClass ?? screenName,
  });
}
