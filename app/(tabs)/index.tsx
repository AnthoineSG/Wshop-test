import { useCallback, useMemo, useState } from "react";
import { FlatList, ListRenderItem, RefreshControl } from "react-native";

import { useQuery } from "@tanstack/react-query";
import { useRouter } from "expo-router";

import {
  ErrorSection,
  LoadingSection,
  SearchBar,
  Separator,
  StoreCard,
} from "@/components";
import { getStores, storeKeys } from "@/services";
import { Store } from "@/types";
import { Button, ScreenContainer, Text } from "@/ui";

export default function ListScreen() {
  const router = useRouter();
  const [sortAscending, setSortAscending] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  const {
    data: stores = [],
    isLoading,
    isError,
    error,
    isRefetching,
    refetch,
  } = useQuery({
    queryKey: storeKeys.all,
    queryFn: getStores,
    staleTime: 1000 * 60 * 5,
  });

  const filteredStores = useMemo<Store[]>(() => {
    const sorted = [...stores].sort((a, b) => {
      return sortAscending
        ? a.name.localeCompare(b.name, "fr")
        : b.name.localeCompare(a.name, "fr");
    });

    const normalizedQuery = searchQuery.trim().toLowerCase();
    if (!normalizedQuery) {
      return sorted;
    }

    return sorted.filter(
      (store) =>
        store.name.toLowerCase().includes(normalizedQuery) ||
        store.description.toLowerCase().includes(normalizedQuery),
    );
  }, [searchQuery, sortAscending, stores]);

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
    <ScreenContainer style={{ gap: 12, justifyContent: "flex-start" }}>
      <SearchBar value={searchQuery} onChange={setSearchQuery} />

      <Button
        onPress={() => setSortAscending((current) => !current)}
        title={`Trier par nom : ${sortAscending ? "A → Z" : "Z → A"}`}
        disabled={isLoading || isError || isRefetching}
      />

      {isLoading ? (
        <LoadingSection message="Chargement des magasins…" />
      ) : isError ? (
        <ErrorSection
          error={error}
          refetch={refetch}
          title="Réessayer"
          message="Impossible de charger les magasins."
        />
      ) : (
        <FlatList
          data={filteredStores}
          renderItem={renderItem}
          style={{ width: "100%", marginTop: 18 }}
          keyExtractor={(item) => item.id}
          ItemSeparatorComponent={() => <Separator />}
          ListEmptyComponent={<Text>Aucun magasin trouvé</Text>}
          refreshControl={
            <RefreshControl refreshing={isRefetching} onRefresh={refetch} />
          }
          initialNumToRender={20}
          maxToRenderPerBatch={20}
          windowSize={5}
        />
      )}
    </ScreenContainer>
  );
}
