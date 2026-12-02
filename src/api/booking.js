
export async function submitBooking(bookingDetails) {
  const delay = Math.floor(Math.random() * 1001) + 500;

  await new Promise((resolve) => setTimeout(resolve, delay));

  if (Math.random() < 0.2) {
    throw new Error("Booking failed. Please try again.");
  }

  return {
    id: `GT-${Date.now()}`,
    ...bookingDetails,
    status: "confirmed",
    bookedAt: new Date().toISOString(),
  };
}
