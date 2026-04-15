import { FC } from "react";
import { View } from "react-native";

type SeparatorProps = Record<string, never>;

export const Separator: FC<SeparatorProps> = () => {
  return <View style={{ height: 12 }} />;
};
