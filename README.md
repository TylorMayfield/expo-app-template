# Expo App Template

A production-ready Expo template with **Tailwind CSS** (NativeWind), **Firebase Analytics**, **SQLite**, and **AdMob native ads** support.

## Features

- **Expo SDK 55** – Latest Expo with React Native 0.83
- **NativeWind** – Tailwind CSS for React Native
- **Firebase Analytics** – Via React Native Firebase
- **expo-sqlite** – Local SQLite database
- **AdMob** – Native ads via react-native-google-mobile-ads

## Prerequisites

- Node.js 20+
- [EAS CLI](https://docs.expo.dev/build/setup/) for native builds
- Firebase project (for Analytics)
- AdMob account (for ads)

## Quick Start

```bash
npm install
npm start
```

## Development Modes

### Web (Expo Go compatible)

```bash
npm run web
```

### Native (requires development build)

Firebase Analytics and AdMob use native modules and **do not work in Expo Go**. You need a development build:

```bash
# Install dev client
npx expo install expo-dev-client

# Build for your platform (EAS Build)
eas build --profile development --platform android
# or
eas build --profile development --platform ios

# Run with dev client
npx expo start --dev-client
```

## Setup Guide

### 1. Firebase Analytics

1. Create a project at [Firebase Console](https://console.firebase.google.com/)
2. Add Android and iOS apps to your project
3. Download `google-services.json` (Android) and `GoogleService-Info.plist` (iOS)
4. Place both files in the project root

The app will automatically include Firebase when these files are present.

### 2. AdMob

The template uses **Google's test App IDs** for development. Replace them in `app.config.js` before publishing:

```js
[
  "react-native-google-mobile-ads",
  {
    androidAppId: "ca-app-pub-YOUR-PUBLISHER-ID~YOUR-APP-ID",
    iosAppId: "ca-app-pub-YOUR-PUBLISHER-ID~YOUR-APP-ID",
  },
],
```

For production native ads, update the ad unit ID in `components/NativeAdCard.tsx`.

### 3. SQLite

SQLite is ready to use. See `lib/database.ts` for initialization and helpers:

```ts
import { addItem, getItems } from "./lib/database";

await addItem("My item");
const items = await getItems();
```

### 4. Tailwind / NativeWind

Use `className` on React Native components:

```tsx
<View className="flex-1 items-center justify-center bg-blue-500">
  <Text className="text-xl font-bold text-white">Hello</Text>
</View>
```

## Project Structure

```
├── App.tsx              # Main app
├── app.config.js        # Expo config (Firebase, AdMob)
├── global.css           # Tailwind directives
├── nativewind-env.d.ts  # TypeScript types for NativeWind
├── components/
│   └── NativeAdCard.tsx # Example native ad component
├── lib/
│   ├── analytics.ts     # Firebase Analytics helpers
│   ├── ads.ts           # AdMob initialization
│   └── database.ts      # SQLite helpers
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Start Expo dev server |
| `npm run android` | Run on Android |
| `npm run ios` | Run on iOS |
| `npm run web` | Run in web browser |

## Notes

- **Expo Go**: Web and basic testing work. Firebase and AdMob require a dev build.
- **Firebase**: Add config files before running `npx expo prebuild` or EAS builds.
- **AdMob**: Use test IDs during development to avoid policy violations.
