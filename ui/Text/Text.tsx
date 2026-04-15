import { FC, ReactNode } from "react";
import { StyleProp, Text as TextRN, TextStyle } from "react-native";

type TextProps = {
  children: ReactNode;
  style?: StyleProp<TextStyle>;
};

export const Text: FC<TextProps> = ({ children, style }) => {
  return (
    <TextRN
      style={[
        {
          fontSize: 16,
        },
        style,
      ]}
    >
      {children}
    </TextRN>
  );
};
