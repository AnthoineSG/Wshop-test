import { View } from "react-native";

import { useQuery } from "@tanstack/react-query";
import { useLocalSearchParams } from "expo-router";

import { HeaderSection } from "@/components";
import { getStoreById, storeKeys } from "@/services";
import { Store } from "@/types";
import { ScreenContainer, Text } from "@/ui";

export default function DetailScreen() {
  const { id } = useLocalSearchParams<Pick<Store, "id">>();

  const { data: store, isLoading } = useQuery({
    queryKey: id ? storeKeys.detail(id) : ["store", "unknown"],
    queryFn: () => (id ? getStoreById(id) : Promise.resolve(undefined)),
    enabled: Boolean(id),
  });

  return (
    <ScreenContainer>
      {isLoading ? (
        <Text>Chargement du magasin…</Text>
      ) : !store ? (
        <Text>
          Magasin introuvable. Retournez à la liste et essayez de nouveau.
        </Text>
      ) : (
        <View style={{ gap: 16 }}>
          <HeaderSection store={store} />

          <View style={{ width: "100%", gap: 8, alignItems: "center" }}>
            <Text>
              <Text style={{ textDecorationLine: "underline" }}>
                Description :
              </Text>{" "}
              {store.description}
            </Text>

            <Text>
              <Text style={{ textDecorationLine: "underline" }}>
                Horaires :
              </Text>{" "}
              {store.hours}
            </Text>
          </View>
        </View>
      )}
    </ScreenContainer>
  );
}
