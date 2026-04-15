import { fireEvent, render } from "@testing-library/react-native";
import React from "react";
import { Text } from "react-native";

import { Button } from "./Button";

describe("@/ui/Button", () => {
  it("title === 'test' & onPress === jest.fn() - buttonPressable is rendered - buttonText is rendered", () => {
    const onPress = jest.fn();
    const { getByText } = render(<Button title="test" onPress={onPress} />);

    const buttonText = getByText("test");
    fireEvent.press(buttonText);

    expect(onPress).toHaveBeenCalledTimes(1);
  });

  describe("Show/Hide", () => {
    it("!!title && !icon - Show buttonText - Hide icon", () => {
      const onPress = jest.fn();
      const { getByText, queryByText } = render(
        <Button title="Only title" onPress={onPress} />,
      );

      expect(getByText("Only title")).toBeTruthy();
      expect(queryByText("Icon")).toBeNull();
    });

    it("!title && !!icon - Hide buttonText - Show icon", () => {
      const onPress = jest.fn();
      const { getByText, queryByText } = render(
        <Button icon={<Text>Icon</Text>} onPress={onPress} />,
      );

      expect(getByText("Icon")).toBeTruthy();
      expect(queryByText("Only title")).toBeNull();
    });
  });

  describe("Props", () => {
    it("!!title && !!disabled - Button cant be pressed", () => {
      const onPress = jest.fn();
      const { getByText } = render(
        <Button title="Disabled" onPress={onPress} disabled />,
      );

      fireEvent.press(getByText("Disabled"));
      expect(onPress).not.toHaveBeenCalled();
    });

    it("!!title && !!color - Button has correct color", () => {
      const onPress = jest.fn();
      const { toJSON } = render(
        <Button title="Color" onPress={onPress} color="#34A853" />,
      );

      const tree = toJSON();
      expect(tree).toHaveStyle({ backgroundColor: "#34A853" });
    });
  });
});
