const path = require("path");
const fs = require("fs");

const projectRoot = __dirname;

// Check if Firebase config files exist (required for @react-native-firebase/app)
const hasGoogleServices =
  fs.existsSync(path.join(projectRoot, "google-services.json")) &&
  fs.existsSync(path.join(projectRoot, "GoogleService-Info.plist"));

const plugins = [
  "expo-sqlite",
  // Firebase - only include when config files exist
  ...(hasGoogleServices ? ["@react-native-firebase/app"] : []),
  [
    "react-native-google-mobile-ads",
    {
      // Use Google's test App IDs for development - replace with your production IDs
      androidAppId: "ca-app-pub-3940256099942544~3347511713",
      iosAppId: "ca-app-pub-3940256099942544~1458002511",
    },
  ],
];

module.exports = {
  expo: {
    name: "expo-app-template",
    slug: "expo-app-template",
    version: "1.0.0",
    orientation: "portrait",
    icon: "./assets/icon.png",
    userInterfaceStyle: "light",
    splash: {
      image: "./assets/splash-icon.png",
      resizeMode: "contain",
      backgroundColor: "#ffffff",
    },
    ios: {
      supportsTablet: true,
      ...(hasGoogleServices && {
        googleServicesFile: "./GoogleService-Info.plist",
      }),
    },
    android: {
      ...(hasGoogleServices && {
        googleServicesFile: "./google-services.json",
      }),
      adaptiveIcon: {
        backgroundColor: "#E6F4FE",
        foregroundImage: "./assets/android-icon-foreground.png",
        backgroundImage: "./assets/android-icon-background.png",
        monochromeImage: "./assets/android-icon-monochrome.png",
      },
      predictiveBackGestureEnabled: false,
    },
    web: {
      favicon: "./assets/favicon.png",
      bundler: "metro",
    },
    plugins,
  },
};
