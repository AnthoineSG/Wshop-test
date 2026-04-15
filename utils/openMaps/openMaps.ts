import { Store } from "@/types";
import { Linking, Platform } from "react-native";

type OpenMaps = (args: { store: Store }) => Promise<void>;

export const openMaps: OpenMaps = async ({ store }) => {
  if (!store) {
    return;
  }

  const { lat, lng } = store.coordinates;
  const geoUrl =
    Platform.OS === "ios"
      ? `maps://?q=${lat},${lng}`
      : `geo:${lat},${lng}?q=${lat},${lng}`;
  const browserUrl = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;

  try {
    const canOpenGeo = await Linking.canOpenURL(geoUrl);
    await Linking.openURL(canOpenGeo ? geoUrl : browserUrl);
  } catch (error) {
    console.warn("Unable to open maps", error);
    await Linking.openURL(browserUrl);
  }
};
