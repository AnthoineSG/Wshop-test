import { Store } from "@/types";
import { Button, Text } from "@/ui";
import { openMaps } from "@/utils";
import { MaterialIcons } from "@expo/vector-icons";
import { FC } from "react";
import { View } from "react-native";
import { onPressAddFavorite, onPressRemoveFavorite } from "./computes";

type HeaderSectionProps = {
  store: Store;
};

export const HeaderSection: FC<HeaderSectionProps> = ({ store }) => {
  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        flexWrap: "wrap",
        justifyContent: "space-evenly",
        gap: 12,
      }}
    >
      <Text style={{ fontSize: 20, fontWeight: "700", textAlign: "center" }}>
        {store.name}
      </Text>

      <View style={{ flexDirection: "row", gap: 8, flexWrap: "wrap" }}>
        <Button
          icon={<MaterialIcons name="favorite" size={20} color="white" />}
          onPress={() => onPressAddFavorite({ store })}
        />
        <Button
          color="red"
          icon={<MaterialIcons name="delete" size={20} color="white" />}
          onPress={() => onPressRemoveFavorite({ store })}
        />
        <Button
          color="#34A853"
          title="Go"
          onPress={() => openMaps({ store })}
        />
      </View>
    </View>
  );
};
