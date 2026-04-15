import { Button, Text } from "@/ui";
import { FC } from "react";
import { View } from "react-native";

type ErrorSectionProps = {
  title: string;
  refetch: () => void;
  message?: string;
  error?: Error | null;
};

export const ErrorSection: FC<ErrorSectionProps> = ({
  error,
  refetch,
  title,
  message,
}) => {
  return (
    <View
      style={{
        width: "100%",
        height: "100%",
        justifyContent: "center",
        alignItems: "center",
        gap: 16,
      }}
    >
      {!!message && <Text>{message}</Text>}

      {error instanceof Error && (
        <Text style={{ color: "red" }}>{error.message}</Text>
      )}

      <Button onPress={refetch} title={title} />
    </View>
  );
};
