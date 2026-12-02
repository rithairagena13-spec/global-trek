import { createSelector, createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [],
};

const itinerarySlice = createSlice({
  name: "itinerary",
  initialState,
  reducers: {
    destinationAdded: {
      reducer(state, action) {
        const exists = state.items.some(
          (item) => item.id === action.payload.id,
        );

        if (!exists) {
          state.items.push(action.payload);
        }
      },

      prepare(destination) {
        return {
          payload: {
            id: destination.id,
            name: destination.name,
            capital: destination.capital,
            region: destination.region,
            image: destination.image,
          },
        };
      },
    },

    destinationRemoved(state, action) {
      state.items = state.items.filter(
        (item) => item.id !== action.payload,
      );
    },

    itineraryCleared(state) {
      state.items = [];
    },
  },
});

export const {
  destinationAdded,
  destinationRemoved,
  itineraryCleared,
} = itinerarySlice.actions;

export const selectItineraryItems = (state) => state.itinerary.items;

export const selectItineraryCount = createSelector(
  [selectItineraryItems],
  (items) => items.length,
);

export default itinerarySlice.reducer;