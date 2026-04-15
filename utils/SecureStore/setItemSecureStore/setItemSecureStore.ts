import * as SecureStore from "expo-secure-store";

type SetItemSecureStore = (key: string, value: string) => Promise<void>;

export const setItemSecureStore: SetItemSecureStore = async (key, value) => {
  try {
    await SecureStore.setItemAsync(key, value);
  } catch (error) {
    console.warn(`Unable to set item with key "${key}" in SecureStore`, error);
  }
};
