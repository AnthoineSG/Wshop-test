import { STORAGE_KEYS } from "@/enum";
import { Store } from "@/types";
import { getItemSecureStore, setItemSecureStore } from "@/utils";

type OnPressRemoveFavorite = (args: { store: Store }) => Promise<void>;

export const onPressRemoveFavorite: OnPressRemoveFavorite = async ({
  store,
}) => {
  const favorites = (await getItemSecureStore(STORAGE_KEYS.FAVORITES)) ?? "[]";
  const parsedFavorites: Store[] = JSON.parse(favorites);

  const isAlreadyFavorite = parsedFavorites.some((fav) => fav.id === store?.id);
  if (!isAlreadyFavorite) {
    return;
  }

  const updatedFavorites = parsedFavorites.filter(
    (fav) => fav.id !== store?.id,
  );

  setItemSecureStore(
    STORAGE_KEYS.FAVORITES,
    JSON.stringify([...updatedFavorites]),
  );
};
