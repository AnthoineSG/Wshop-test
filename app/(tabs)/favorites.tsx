import { Separator, StoreCard } from "@/components";
import { STORAGE_KEYS } from "@/enum";
import { Store } from "@/types";
import { ScreenContainer, Text } from "@/ui";
import { getItemSecureStore } from "@/utils";
import { useFocusEffect } from "@react-navigation/native";
import { useRouter } from "expo-router";
import { useCallback, useState } from "react";
import { FlatList, ListRenderItem, RefreshControl } from "react-native";

export default function FavoritesScreen() {
  const router = useRouter();
  const [favorites, setFavorites] = useState<Store[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const loadFavorites = useCallback(async () => {
    setIsLoading(true);

    try {
      const storedFavorites = await getItemSecureStore(STORAGE_KEYS.FAVORITES);
      if (!storedFavorites) {
        setFavorites([]);
        return;
      }

      const parsedFavorites: Store[] = JSON.parse(storedFavorites);
      setFavorites(parsedFavorites);
    } catch (error) {
      console.warn("Unable to load favorites", error);
      setFavorites([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadFavorites();
    }, [loadFavorites]),
  );

  const renderItem = useCallback<ListRenderItem<Store>>(
    ({ item }) => {
      const onPressItem = () => {
        router.push({ pathname: "/detail", params: { id: item.id } });
      };

      return <StoreCard onPress={onPressItem} name={item.name} />;
    },
    [router],
  );

  return (
    <ScreenContainer>
      {isLoading ? (
        <Text>Chargement des favoris...</Text>
      ) : (
        <FlatList
          data={favorites}
          renderItem={renderItem}
          style={{ width: "100%" }}
          keyExtractor={(item) => item.id}
          ItemSeparatorComponent={() => <Separator />}
          ListEmptyComponent={<Text>Aucun favori trouvé</Text>}
          refreshControl={
            <RefreshControl refreshing={isLoading} onRefresh={loadFavorites} />
          }
        />
      )}
    </ScreenContainer>
  );
}
