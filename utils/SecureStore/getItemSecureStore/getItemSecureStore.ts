import * as SecureStore from "expo-secure-store";

type GetItemSecureStore = (key: string) => Promise<string | null>;

export const getItemSecureStore: GetItemSecureStore = async (key) => {
  try {
    const value = await SecureStore.getItemAsync(key);
    return value;
  } catch (error) {
    console.warn(
      `Unable to get item with key "${key}" from SecureStore`,
      error,
    );
    return null;
  }
};
