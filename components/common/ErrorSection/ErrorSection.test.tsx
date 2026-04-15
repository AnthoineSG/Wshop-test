import { fireEvent, render } from "@testing-library/react-native";
import React from "react";
import { ErrorSection } from "./ErrorSection";

describe("@/components/common/ErrorSection", () => {
  it("renders message, error text, and button", () => {
    const refetch = jest.fn();

    const { getByText } = render(
      <ErrorSection
        title="Retry"
        refetch={refetch}
        message="Something went wrong"
        error={new Error("Network failure")}
      />,
    );

    expect(getByText("Something went wrong")).toBeTruthy();
    expect(getByText("Network failure")).toBeTruthy();
    expect(getByText("Retry")).toBeTruthy();
  });

  it("calls refetch when the button is pressed", () => {
    const refetch = jest.fn();

    const { getByText } = render(
      <ErrorSection title="Retry" refetch={refetch} />,
    );

    fireEvent.press(getByText("Retry"));
    expect(refetch).toHaveBeenCalledTimes(1);
  });
});
