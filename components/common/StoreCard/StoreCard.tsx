import { Store } from "@/types";
import { Text } from "@/ui";
import { FC } from "react";
import { Pressable } from "react-native";

type StoreCardProps = {
  onPress: () => void;
  name: Store["name"];
};

export const StoreCard: FC<StoreCardProps> = ({ onPress, name }) => {
  return (
    <Pressable
      onPress={onPress}
      style={{
        backgroundColor: "#d19191",
        alignItems: "center",
        justifyContent: "center",
        paddingVertical: 18,
        paddingHorizontal: 24,
        borderRadius: 10,
      }}
    >
      <Text style={{ textAlign: "center" }}>{name}</Text>
    </Pressable>
  );
};
