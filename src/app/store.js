import { configureStore } from "@reduxjs/toolkit";
import itineraryReducer from "../features/itinerary/itinerarySlice";

const loadItinerary = () => {
  try {
    const saved = localStorage.getItem("globalTrekItinerary");
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
};

export const store = configureStore({
  reducer: {
    itinerary: itineraryReducer,
  },
  preloadedState: {
    itinerary: {
      items: loadItinerary(),
    },
  },
});

store.subscribe(() => {
  try {
    localStorage.setItem(
      "globalTrekItinerary",
      JSON.stringify(store.getState().itinerary.items),
    );
  } catch {
    // Storage may be unavailable.
  }
});