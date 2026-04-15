import { FC, ReactNode } from "react";
import { Pressable, Text } from "react-native";

type ButtonBase = {
  color?: string;
  onPress: () => void;
  disabled?: boolean;
};

type ButtonProps = ButtonBase &
  (
    | {
        title: string;
        icon?: never;
      }
    | {
        title?: never;
        icon: ReactNode;
      }
  );

export const Button: FC<ButtonProps> = ({
  color = "#007aff",
  onPress,
  title,
  icon,
  disabled,
}) => {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => ({
        backgroundColor: disabled ? "#ccc" : color,

        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",

        gap: 8,
        paddingVertical: 12,
        paddingHorizontal: 18,
        borderRadius: 10,

        opacity: pressed ? 0.7 : 1,
        transform: [{ scale: pressed ? 0.95 : 1 }],
      })}
      disabled={disabled}
      android_ripple={{ color: "rgba(255,255,255,0.2)" }}
      testID="buttonPressable"
    >
      {title && (
        <Text
          style={{ color: "white", fontSize: 16, fontWeight: "600" }}
          testID="buttonText"
        >
          {title}
        </Text>
      )}

      {icon}
    </Pressable>
  );
};
