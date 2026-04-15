import { render } from "@testing-library/react-native";
import React from "react";
import { Separator } from "./Separator";

describe("@/components/common/Separator", () => {
  it("renders a view with a fixed height separator", () => {
    const { toJSON } = render(<Separator />);

    expect(toJSON()).toHaveStyle({ height: 12 });
  });
});
