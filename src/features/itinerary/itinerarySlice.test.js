import { describe, expect, it } from "vitest";
import itineraryReducer, {
  destinationAdded,
  destinationRemoved,
  itineraryCleared,
  selectItineraryCount,
} from "./itinerarySlice";

const destination = {
  id: "RW",
  name: "Rwanda",
  capital: "Kigali",
  region: "Africa",
  image: null,
};

describe("itinerarySlice", () => {
  it("adds a destination to the itinerary", () => {
    const state = itineraryReducer(
      undefined,
      destinationAdded(destination),
    );

    expect(state.items).toHaveLength(1);
    expect(state.items[0].name).toBe("Rwanda");
  });

  it("prevents adding the same destination twice", () => {
    let state = itineraryReducer(undefined, destinationAdded(destination));
    state = itineraryReducer(state, destinationAdded(destination));

    expect(state.items).toHaveLength(1);
  });

  it("removes a destination by its ID", () => {
    let state = itineraryReducer(undefined, destinationAdded(destination));
    state = itineraryReducer(state, destinationRemoved("RW"));

    expect(state.items).toHaveLength(0);
  });

  it("clears all itinerary destinations", () => {
    let state = itineraryReducer(undefined, destinationAdded(destination));
    state = itineraryReducer(state, itineraryCleared());

    expect(state.items).toEqual([]);
  });

  it("returns the correct memoized itinerary count", () => {
    const state = {
      itinerary: {
        items: [destination, { ...destination, id: "KE", name: "Kenya" }],
      },
    };

    expect(selectItineraryCount(state)).toBe(2);
  });
});