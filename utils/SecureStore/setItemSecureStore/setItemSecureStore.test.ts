import { STORAGE_KEYS } from "@/enum";
import { setItemSecureStore } from "@/utils";
import * as SecureStore from "expo-secure-store";

jest.mock("expo-secure-store", () => ({
  setItemAsync: jest.fn(),
}));

describe("setItemSecureStore", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("calls SecureStore.setItemAsync with provided key and value", async () => {
    (SecureStore.setItemAsync as jest.Mock).mockResolvedValue(undefined);

    await setItemSecureStore(STORAGE_KEYS.FAVORITES, "stored-value");

    expect(SecureStore.setItemAsync).toHaveBeenCalledWith(
      STORAGE_KEYS.FAVORITES,
      "stored-value",
    );
  });

  it("logs a warning when SecureStore.setItemAsync rejects", async () => {
    const warn = jest.spyOn(console, "warn").mockImplementation(() => {});
    (SecureStore.setItemAsync as jest.Mock).mockRejectedValue(
      new Error("fail"),
    );

    await setItemSecureStore(STORAGE_KEYS.FAVORITES, "stored-value");

    expect(warn).toHaveBeenCalledWith(
      `Unable to set item with key "${STORAGE_KEYS.FAVORITES}" in SecureStore`,
      expect.any(Error),
    );

    warn.mockRestore();
  });
});
