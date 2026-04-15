import type { Store } from "@/types";
import { openMaps } from "@/utils/openMaps";
import { Linking, Platform } from "react-native";

jest.mock("react-native", () => ({
  Linking: {
    canOpenURL: jest.fn(),
    openURL: jest.fn(),
  },
  Platform: {
    OS: "android",
  },
}));

describe("@/utils/openMaps", () => {
  const store: Store = {
    id: "1",
    name: "Test Store",
    hours: "9-5",
    coordinates: {
      lat: 1,
      lng: 2,
    },
    description: "Test",
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("returns early when store is undefined", async () => {
    await openMaps({ store: undefined as any });

    expect(Linking.canOpenURL).not.toHaveBeenCalled();
    expect(Linking.openURL).not.toHaveBeenCalled();
  });

  it("opens geo URL on Android when the native maps URL is available", async () => {
    Platform.OS = "android";
    (Linking.canOpenURL as jest.Mock).mockResolvedValue(true);

    await openMaps({ store });

    expect(Linking.canOpenURL).toHaveBeenCalledWith("geo:1,2?q=1,2");
    expect(Linking.openURL).toHaveBeenCalledWith("geo:1,2?q=1,2");
  });

  it("opens maps URL on iOS when the native maps URL is available", async () => {
    Platform.OS = "ios";
    (Linking.canOpenURL as jest.Mock).mockResolvedValue(true);

    await openMaps({ store });

    expect(Linking.canOpenURL).toHaveBeenCalledWith("maps://?q=1,2");
    expect(Linking.openURL).toHaveBeenCalledWith("maps://?q=1,2");
  });

  it("opens browser URL when the native maps URL is unavailable", async () => {
    Platform.OS = "android";
    (Linking.canOpenURL as jest.Mock).mockResolvedValue(false);

    await openMaps({ store });

    expect(Linking.openURL).toHaveBeenCalledWith(
      "https://www.google.com/maps/search/?api=1&query=1,2",
    );
  });

  it("falls back to browser URL when canOpenURL throws", async () => {
    Platform.OS = "android";
    const warn = jest.spyOn(console, "warn").mockImplementation(() => {});
    (Linking.canOpenURL as jest.Mock).mockRejectedValue(new Error("fail"));

    await openMaps({ store });

    expect(warn).toHaveBeenCalledWith("Unable to open maps", expect.any(Error));
    expect(Linking.openURL).toHaveBeenCalledWith(
      "https://www.google.com/maps/search/?api=1&query=1,2",
    );

    warn.mockRestore();
  });
});
