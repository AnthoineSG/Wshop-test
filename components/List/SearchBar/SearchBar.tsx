import { Dispatch, FC, SetStateAction } from "react";
import { TextInput } from "react-native";

type SearchBarProps = {
  value: string;
  onChange: Dispatch<SetStateAction<string>>;
};

export const SearchBar: FC<SearchBarProps> = ({ value, onChange }) => {
  return (
    <TextInput
      value={value}
      onChangeText={onChange}
      placeholder="Rechercher un magasin"
      placeholderTextColor="#999"
      style={{
        width: "100%",
        backgroundColor: "#f2f2f2",
        borderRadius: 12,
        paddingHorizontal: 14,
        paddingVertical: 10,
        color: "#111",
        fontSize: 16,
        borderWidth: 1,
      }}
    />
  );
};
