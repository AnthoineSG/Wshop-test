import { STORAGE_KEYS } from "@/enum";
import { getItemSecureStore } from "@/utils";
import * as SecureStore from "expo-secure-store";

jest.mock("expo-secure-store", () => ({
  getItemAsync: jest.fn(),
}));

describe("getItemSecureStore", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("returns the stored value when SecureStore resolves", async () => {
    (SecureStore.getItemAsync as jest.Mock).mockResolvedValue("stored-value");

    const result = await getItemSecureStore(STORAGE_KEYS.FAVORITES);

    expect(SecureStore.getItemAsync).toHaveBeenCalledWith(
      STORAGE_KEYS.FAVORITES,
    );
    expect(result).toBe("stored-value");
  });

  it("returns null when SecureStore rejects", async () => {
    (SecureStore.getItemAsync as jest.Mock).mockRejectedValue(
      new Error("fail"),
    );

    const result = await getItemSecureStore(STORAGE_KEYS.FAVORITES);

    expect(result).toBeNull();
  });
});
