import { fireEvent, render } from "@testing-library/react-native";
import React from "react";
import { StoreCard } from "./StoreCard";

describe("@/components/common/StoreCard", () => {
  it("renders the store name and calls onPress", () => {
    const onPress = jest.fn();

    const { getByText } = render(
      <StoreCard onPress={onPress} name="Test Store" />,
    );

    const label = getByText("Test Store");
    expect(label).toBeTruthy();

    fireEvent.press(label);
    expect(onPress).toHaveBeenCalledTimes(1);
  });
});
