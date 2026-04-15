import { render } from "@testing-library/react-native";
import React from "react";

import { Text } from "./Text";

describe("@/ui/Text", () => {
  it("Renders children", () => {
    const { getByText } = render(<Text>Hello world</Text>);

    expect(getByText("Hello world")).toBeTruthy();
  });

  describe("Props", () => {
    it("!!styles - Show correct styles", () => {
      const { getByText } = render(
        <Text style={{ color: "#ff0000" }}>Red text</Text>,
      );

      expect(getByText("Red text")).toHaveStyle({ color: "#ff0000" });
    });
  });
});
