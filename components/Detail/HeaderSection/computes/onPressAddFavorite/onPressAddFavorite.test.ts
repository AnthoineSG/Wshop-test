import { Store } from "@/types";
import * as Utils from "@/utils";
import { onPressAddFavorite } from "./onPressAddFavorite";

jest.mock("@/utils", () => ({
  getItemSecureStore: jest.fn(),
  setItemSecureStore: jest.fn(),
}));

describe("@/components/Detail/HeaderSection/computes/onPressAddFavorite", () => {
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

  it("adds a store when favorites is empty", async () => {
    mockedGetItem.mockResolvedValue(null);

    await onPressAddFavorite({ store });

    expect(mockedSetItem).toHaveBeenCalledWith(
      "favorites",
      JSON.stringify([store]),
    );
  });

  it("adds a store when favorites contains other stores", async () => {
    const existingStore: Store = {
      id: "2",
      name: "Other Store",
      hours: "8-18",
      coordinates: { lat: 48.5, lng: 2.5 },
      description: "Other store description",
    };
    mockedGetItem.mockResolvedValue(JSON.stringify([existingStore]));

    await onPressAddFavorite({ store });

    expect(mockedSetItem).toHaveBeenCalledWith(
      "favorites",
      JSON.stringify([existingStore, store]),
    );
  });

  it("does not add a store when it is already a favorite", async () => {
    mockedGetItem.mockResolvedValue(JSON.stringify([store]));

    await onPressAddFavorite({ store });

    expect(mockedSetItem).not.toHaveBeenCalled();
  });
});
