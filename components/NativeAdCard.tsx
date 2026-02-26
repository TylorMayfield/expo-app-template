/**
 * Native Ad component for AdMob.
 * Only works in development/production builds - not in Expo Go or web.
 * Use TestIds.NATIVE for development, your ad unit ID for production.
 */
import { useEffect, useState } from "react";
import { View, Text, Image, Platform } from "react-native";

// Lazy load to avoid crashes in Expo Go when native module isn't available
let NativeAdModule: typeof import("react-native-google-mobile-ads") | null = null;
try {
  NativeAdModule = require("react-native-google-mobile-ads");
} catch {
  // Module not available (Expo Go, web)
}

export function NativeAdCard() {
  const [nativeAd, setNativeAd] = useState<Awaited<ReturnType<typeof import("react-native-google-mobile-ads").NativeAd.createForAdRequest>> | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (Platform.OS === "web" || !NativeAdModule) {
      setError("Native ads require a development build");
      return;
    }

    const { NativeAd, TestIds } = NativeAdModule;
    const adUnitId = __DEV__ ? TestIds.NATIVE : "ca-app-pub-xxxxxxxxxxxxxxxx/yyyyyyyyyy";
    let ad: Awaited<ReturnType<typeof NativeAd.createForAdRequest>> | null = null;

    NativeAd.createForAdRequest(adUnitId)
      .then((loadedAd) => {
        ad = loadedAd;
        setNativeAd(loadedAd);
      })
      .catch((e) => setError(e?.message ?? "Failed to load ad"));

    return () => {
      ad?.destroy();
    };
  }, []);

  if (Platform.OS === "web") {
    return (
      <View className="rounded-lg border border-gray-200 bg-gray-50 p-4">
        <Text className="text-sm text-gray-500">Native ads not supported on web</Text>
      </View>
    );
  }

  if (!NativeAdModule) {
    return (
      <View className="rounded-lg border border-gray-200 bg-gray-50 p-4">
        <Text className="text-sm text-gray-500">
          Run with dev client for ads: npx expo start --dev-client
        </Text>
      </View>
    );
  }

  if (error) {
    return (
      <View className="rounded-lg border border-gray-200 bg-gray-50 p-4">
        <Text className="text-sm text-gray-500">Ad: {error}</Text>
      </View>
    );
  }

  if (!nativeAd) {
    return <View className="h-32 animate-pulse rounded-lg bg-gray-100" />;
  }

  const { NativeAdView, NativeAsset, NativeAssetType, NativeMediaView } = NativeAdModule;

  return (
    <NativeAdView
      nativeAd={nativeAd}
      className="overflow-hidden rounded-lg border border-gray-200 bg-white"
    >
      <View className="flex-row items-center gap-3 p-3">
        {nativeAd.icon && (
          <NativeAsset assetType={NativeAssetType.ICON}>
            <Image
              source={{ uri: nativeAd.icon.url }}
              className="h-12 w-12 rounded-lg"
              resizeMode="cover"
            />
          </NativeAsset>
        )}
        <View className="flex-1">
          <NativeAsset assetType={NativeAssetType.HEADLINE}>
            <Text className="text-base font-semibold text-gray-900" numberOfLines={2}>
              {nativeAd.headline}
            </Text>
          </NativeAsset>
          {nativeAd.advertiser && (
            <NativeAsset assetType={NativeAssetType.ADVERTISER}>
              <Text className="text-sm text-gray-500" numberOfLines={1}>
                {nativeAd.advertiser}
              </Text>
            </NativeAsset>
          )}
        </View>
      </View>
      {(nativeAd.images?.[0] || nativeAd.mediaContent) && (
        <View className="px-3 pb-3">
          <NativeMediaView className="aspect-video w-full rounded-lg" />
        </View>
      )}
      {nativeAd.callToAction && (
        <View className="border-t border-gray-100 p-3">
          <NativeAsset assetType={NativeAssetType.CALL_TO_ACTION}>
            <Text className="text-center font-medium text-blue-600">
              {nativeAd.callToAction}
            </Text>
          </NativeAsset>
        </View>
      )}
      <Text className="px-3 pb-2 text-xs text-gray-400">Ad</Text>
    </NativeAdView>
  );
}
