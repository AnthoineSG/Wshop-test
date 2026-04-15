import { fireEvent, render } from "@testing-library/react-native";
import React from "react";
import { SearchBar } from "./SearchBar";

describe("@/components/List/SearchBar", () => {
  it("renders value and calls onChange when text changes", () => {
    const onChange = jest.fn();

    const { getByPlaceholderText } = render(
      <SearchBar value="abc" onChange={onChange} />,
    );

    const input = getByPlaceholderText("Rechercher un magasin");
    expect(input.props.value).toBe("abc");

    fireEvent.changeText(input, "new value");
    expect(onChange).toHaveBeenCalledWith("new value");
  });
});
