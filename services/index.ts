import { frenchStores } from "@/data";
import { Store } from "@/types";

export const storeKeys = {
  all: ["stores"] as const,
  detail: (id: string) => [...storeKeys.all, "detail", id] as const,
};

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const getStores = async (): Promise<Store[]> => {
  await delay(500);
  return frenchStores;
};

export const getStoreById = async (id: string): Promise<Store | undefined> => {
  const stores = await getStores();
  return stores.find((store) => store.id === id);
};
