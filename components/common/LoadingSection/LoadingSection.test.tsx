import { render } from "@testing-library/react-native";
import React from "react";
import { LoadingSection } from "./LoadingSection";

describe("@/components/common/LoadingSection", () => {
  it("renders the provided loading message", () => {
    const { getByText } = render(
      <LoadingSection message="Loading please wait..." />,
    );

    expect(getByText("Loading please wait...")).toBeTruthy();
  });
});
