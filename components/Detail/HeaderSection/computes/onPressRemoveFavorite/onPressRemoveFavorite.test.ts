import { Store } from "@/types";
import * as Utils from "@/utils";
import { onPressRemoveFavorite } from "./onPressRemoveFavorite";

jest.mock("@/utils", () => ({
  getItemSecureStore: jest.fn(),
  setItemSecureStore: jest.fn(),
}));

describe("@/components/Detail/HeaderSection/computes/onPressRemoveFavorite", () => {
  const store: Store = {
    id: "1",
    name: "Test Store",
    hours: "9-5",
    coordinates: { lat: 48.0, lng: 2.0 },
    description: "Test store description",
  };

  const mockedGetItem = Utils.getItemSecureStore as jest.Mock;
  const mockedSetItem = Utils.setItemSecureStore as jest.Mock;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("removes a store when it is a favorite", async () => {
    mockedGetItem.mockResolvedValue(JSON.stringify([store]));

    await onPressRemoveFavorite({ store });

    expect(mockedSetItem).toHaveBeenCalledWith("favorites", JSON.stringify([]));
  });

  it("does nothing when the store is not in favorites", async () => {
    const existingStore: Store = {
      id: "2",
      name: "Other Store",
      hours: "8-18",
      coordinates: { lat: 48.5, lng: 2.5 },
      description: "Other store description",
    };
    mockedGetItem.mockResolvedValue(JSON.stringify([existingStore]));

    await onPressRemoveFavorite({ store });

    expect(mockedSetItem).not.toHaveBeenCalled();
  });

  it("does nothing when there are no favorites", async () => {
    mockedGetItem.mockResolvedValue(null);

    await onPressRemoveFavorite({ store });

    expect(mockedSetItem).not.toHaveBeenCalled();
  });
});
