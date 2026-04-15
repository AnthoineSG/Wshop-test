import { Store } from "@/types";
import { openMaps } from "@/utils";
import { fireEvent, render } from "@testing-library/react-native";
import React from "react";

import { HeaderSection } from "./HeaderSection";
import { onPressAddFavorite, onPressRemoveFavorite } from "./computes";

jest.mock("@/utils", () => ({
  openMaps: jest.fn(),
}));

jest.mock("@expo/vector-icons", () => ({
  MaterialIcons: () => null,
}));

jest.mock("./computes", () => ({
  onPressAddFavorite: jest.fn(),
  onPressRemoveFavorite: jest.fn(),
}));

describe("@/components/Detail/HeaderSection", () => {
  const store: Store = {
    id: "1",
    name: "Test Store",
    hours: "9-5",
    coordinates: { lat: 48.0, lng: 2.0 },
    description: "Test store description",
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renders store name and three action buttons", () => {
    const { getByText, getAllByTestId } = render(
      <HeaderSection store={store} />,
    );

    expect(getByText("Test Store")).toBeTruthy();
    expect(getAllByTestId("buttonPressable")).toHaveLength(3);
  });

  it("calls onPressAddFavorite when the first button is pressed", () => {
    const { getAllByTestId } = render(<HeaderSection store={store} />);

    fireEvent.press(getAllByTestId("buttonPressable")[0]);
    expect(onPressAddFavorite).toHaveBeenCalledWith({ store });
  });

  it("calls onPressRemoveFavorite when the second button is pressed", () => {
    const { getAllByTestId } = render(<HeaderSection store={store} />);

    fireEvent.press(getAllByTestId("buttonPressable")[1]);
    expect(onPressRemoveFavorite).toHaveBeenCalledWith({ store });
  });

  it("calls openMaps when the Go button is pressed", () => {
    const { getAllByTestId } = render(<HeaderSection store={store} />);

    fireEvent.press(getAllByTestId("buttonPressable")[2]);
    expect(openMaps).toHaveBeenCalledWith({ store });
  });
});
