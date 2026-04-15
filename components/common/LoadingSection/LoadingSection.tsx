import { Text } from "@/ui";
import { FC } from "react";
import { View } from "react-native";

type LoadingSectionProps = {
  message: string;
};

export const LoadingSection: FC<LoadingSectionProps> = ({ message }) => {
  return (
    <View
      style={{
        width: "100%",
        height: "100%",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text>{message}</Text>
    </View>
  );
};
