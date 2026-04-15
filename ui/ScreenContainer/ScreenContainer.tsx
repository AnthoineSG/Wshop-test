import { FC, ReactNode } from "react";
import { StyleProp, View, ViewStyle } from "react-native";

type ScreenContainerProps = {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
};

export const ScreenContainer: FC<ScreenContainerProps> = ({
  children,
  style,
}) => {
  return (
    <View
      style={[
        {
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          paddingVertical: 12,
          paddingHorizontal: 18,
        },
        style,
      ]}
    >
      {children}
    </View>
  );
};
