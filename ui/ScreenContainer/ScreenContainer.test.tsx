import { render } from "@testing-library/react-native";
import React from "react";

import { Text } from "../Text";
import { ScreenContainer } from "./ScreenContainer";

describe("@/ui/ScreenContainer", () => {
  it("Renders children", () => {
    const { getByText } = render(
      <ScreenContainer>
        <Text>Child content</Text>
      </ScreenContainer>,
    );

    expect(getByText("Child content")).toBeTruthy();
  });

  describe("Props", () => {
    it("!!style - Show correct styles", () => {
      const { toJSON } = render(
        <ScreenContainer style={{ backgroundColor: "pink" }}>
          <Text>Styled</Text>
        </ScreenContainer>,
      );

      expect(toJSON()).toHaveStyle({ backgroundColor: "pink" });
    });
  });
});
