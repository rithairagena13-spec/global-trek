
import { configureStore } from "@reduxjs/toolkit";
import itineraryReducer from "../features/itinerary/itinerarySlice";
import budgetReducer from "../features/budget/budgetSlice";
import bookingReducer from "../features/booking/bookingSlice";

const loadState = (key, fallback) => {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
};

export const store = configureStore({
  reducer: {
    itinerary: itineraryReducer,
    budget: budgetReducer,
    booking: bookingReducer,
  },

  preloadedState: {
    itinerary: {
      items: loadState("globalTrekItinerary", []),
    },
    budget: loadState("globalTrekBudget", {
      totalBudget: 0,
      expenses: [],
    }),
  },
});

store.subscribe(() => {
  try {
    const state = store.getState();

    localStorage.setItem(
      "globalTrekItinerary",
      JSON.stringify(state.itinerary.items),
    );

    localStorage.setItem(
      "globalTrekBudget",
      JSON.stringify(state.budget),
    );
  } catch {
    // Storage may be unavailable.
  }
});
