import { STORAGE_KEYS } from "@/enum";
import { removeItemSecureStore } from "@/utils";
import * as SecureStore from "expo-secure-store";

jest.mock("expo-secure-store", () => ({
  deleteItemAsync: jest.fn(),
}));

describe("removeItemSecureStore", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("calls SecureStore.deleteItemAsync with the provided key", async () => {
    (SecureStore.deleteItemAsync as jest.Mock).mockResolvedValue(undefined);

    await removeItemSecureStore(STORAGE_KEYS.FAVORITES);

    expect(SecureStore.deleteItemAsync).toHaveBeenCalledWith(
      STORAGE_KEYS.FAVORITES,
    );
  });

  it("logs a warning when SecureStore.deleteItemAsync rejects", async () => {
    const warn = jest.spyOn(console, "warn").mockImplementation(() => {});
    (SecureStore.deleteItemAsync as jest.Mock).mockRejectedValue(
      new Error("fail"),
    );

    await removeItemSecureStore(STORAGE_KEYS.FAVORITES);

    expect(warn).toHaveBeenCalledWith(
      `Unable to remove item with key "${STORAGE_KEYS.FAVORITES}" from SecureStore`,
      expect.any(Error),
    );

    warn.mockRestore();
  });
});
