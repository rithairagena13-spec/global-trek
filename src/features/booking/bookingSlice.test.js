import { describe, expect, it } from "vitest";
import bookingReducer, { checkoutBooking } from "./bookingSlice";

describe("bookingSlice", () => {
  it("sets the status to loading when checkout begins", () => {
    const state = bookingReducer(
      undefined,
      checkoutBooking.pending("request-1", {}),
    );

    expect(state.status).toBe("loading");
    expect(state.error).toBeNull();
  });

  it("stores the booking after successful checkout", () => {
    const booking = {
      id: "GT-123",
      status: "confirmed",
      destinations: ["Rwanda"],
    };

    const state = bookingReducer(
      undefined,
      checkoutBooking.fulfilled(booking, "request-1", {}),
    );

    expect(state.status).toBe("succeeded");
    expect(state.currentBooking).toEqual(booking);
    expect(state.history).toHaveLength(1);
  });

  it("handles a failed checkout", () => {
    const state = bookingReducer(
      undefined,
      checkoutBooking.rejected(
        new Error("Booking failed"),
        "request-1",
        {},
      ),
    );

    expect(state.status).toBe("failed");
    expect(state.error).toBe("Something went wrong during checkout.");
  });
});