import * as SecureStore from "expo-secure-store";

type RemoveItemSecureStore = (key: string) => Promise<void>;

export const removeItemSecureStore: RemoveItemSecureStore = async (key) => {
  try {
    await SecureStore.deleteItemAsync(key);
  } catch (error) {
    console.warn(
      `Unable to remove item with key "${key}" from SecureStore`,
      error,
    );
  }
};
