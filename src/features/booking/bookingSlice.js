
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { submitBooking } from "../../api/booking";

export const checkoutBooking = createAsyncThunk(
  "booking/checkoutBooking",
  async (bookingDetails, { rejectWithValue }) => {
    try {
      return await submitBooking(bookingDetails);
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);

const initialState = {
  status: "idle",
  currentBooking: null,
  history: [],
  error: null,
};

const bookingSlice = createSlice({
  name: "booking",
  initialState,
  reducers: {
    bookingHistoryCleared(state) {
      state.history = [];
    },
    bookingStatusReset(state) {
      state.status = "idle";
      state.currentBooking = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(checkoutBooking.pending, (state) => {
        state.status = "loading";
        state.error = null;
        state.currentBooking = null;
      })
      .addCase(checkoutBooking.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.currentBooking = action.payload;
        state.history.unshift(action.payload);
      })
      .addCase(checkoutBooking.rejected, (state, action) => {
        state.status = "failed";
        state.error =
          action.payload || "Something went wrong during checkout.";
      });
  },
});

export const {
  bookingHistoryCleared,
  bookingStatusReset,
} = bookingSlice.actions;

export default bookingSlice.reducer;
