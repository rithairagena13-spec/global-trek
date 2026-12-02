
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import {
  CheckCircle,
  CreditCard,
  LoaderCircle,
  MapPin,
  Plane,
  Receipt,
  XCircle,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { checkoutBooking } from "../features/booking/bookingSlice";
import { selectExpenses, selectTotalExpenses } from "../features/budget/budgetSlice";
import { selectItineraryItems } from "../features/itinerary/itinerarySlice";

export default function Checkout() {
  const dispatch = useDispatch();

  const destinations = useSelector(selectItineraryItems);
  const expenses = useSelector(selectExpenses);
  const totalExpenses = useSelector(selectTotalExpenses);

  const { status, currentBooking, history, error } = useSelector(
    (state) => state.booking,
  );

  const [travelerName, setTravelerName] = useState("");
  const [email, setEmail] = useState("");
  const [travelDate, setTravelDate] = useState("");
  const [formError, setFormError] = useState("");

  const handleCheckout = (event) => {
    event.preventDefault();

    if (!travelerName.trim() || !email.trim() || !travelDate) {
      setFormError("Please complete all booking details.");
      return;
    }

    if (destinations.length === 0) {
      setFormError("Add at least one destination to your itinerary.");
      return;
    }

    setFormError("");

    dispatch(
      checkoutBooking({
        travelerName: travelerName.trim(),
        email: email.trim(),
        travelDate,
        destinations: destinations.map(({ id, name }) => ({ id, name })),
        expenses,
        estimatedExpenses: totalExpenses,
      }),
    );
  };

  return (
    <div className="min-h-screen bg-[#F7F6F2]">
      <Navbar />

      <main>
        <section className="bg-[#123B35] px-6 py-16 text-white md:py-20">
          <div className="mx-auto max-w-7xl">
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#C58B45]">
              Complete your travel plans
            </span>
            <h1 className="mt-4 text-4xl font-bold md:text-5xl">
              Booking & Checkout
            </h1>
            <p className="mt-4 max-w-2xl leading-7 text-white/70">
              Review your destinations and submit your simulated travel booking.
            </p>
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl gap-8 px-6 py-12 lg:grid-cols-2">
          <div className="rounded-2xl border border-[#E5E7E2] bg-white p-6">
            <h2 className="text-xl font-bold text-[#123B35]">
              Traveler information
            </h2>

            <form onSubmit={handleCheckout} className="mt-6 space-y-5">
              <label className="block">
                <span className="mb-2 block text-sm text-[#75817B]">
                  Full name
                </span>
                <input
                  required
                  value={travelerName}
                  onChange={(event) => setTravelerName(event.target.value)}
                  placeholder="Enter your full name"
                  className="w-full rounded-xl border border-[#E5E7E2] px-4 py-3 outline-none focus:border-[#C58B45]"
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-sm text-[#75817B]">
                  Email address
                </span>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-[#E5E7E2] px-4 py-3 outline-none focus:border-[#C58B45]"
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-sm text-[#75817B]">
                  Planned travel date
                </span>
                <input
                  required
                  type="date"
                  min={new Date().toISOString().split("T")[0]}
                  value={travelDate}
                  onChange={(event) => setTravelDate(event.target.value)}
                  className="w-full rounded-xl border border-[#E5E7E2] px-4 py-3 outline-none focus:border-[#C58B45]"
                />
              </label>

              {formError && (
                <p role="alert" className="text-sm text-red-600">
                  {formError}
                </p>
              )}

              {status === "failed" && (
                <div role="alert" className="rounded-xl bg-red-50 p-4 text-sm text-red-700">
                  <XCircle className="mb-2" size={20} />
                  {error}
                </div>
              )}

              {status === "succeeded" && currentBooking && (
                <div role="status" className="rounded-xl bg-green-50 p-4 text-sm text-green-800">
                  <CheckCircle className="mb-2" size={22} />
                  <p className="font-bold">Booking confirmed!</p>
                  <p className="mt-1">Reference: {currentBooking.id}</p>
                </div>
              )}

              <button
                type="submit"
                disabled={status === "loading"}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#123B35] px-6 py-4 font-semibold text-white transition hover:bg-[#1D5148] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === "loading" ? (
                  <>
                    <LoaderCircle className="animate-spin" size={19} />
                    Processing booking...
                  </>
                ) : (
                  <>
                    <CreditCard size={19} />
                    Confirm simulated booking
                  </>
                )}
              </button>

              <p className="text-xs leading-5 text-[#75817B]">
                This is a demonstration checkout. No real payment is
                collected and no actual travel reservation is made.
              </p>
            </form>
          </div>

          <div className="space-y-6">
            <section className="rounded-2xl border border-[#E5E7E2] bg-white p-6">
              <div className="flex items-center gap-3">
                <Plane className="text-[#C58B45]" size={24} />
                <h2 className="text-xl font-bold text-[#123B35]">
                  Your travel summary
                </h2>
              </div>

              {destinations.length === 0 ? (
                <div className="py-10 text-center">
                  <MapPin className="mx-auto text-[#C58B45]" size={32} />
                  <p className="mt-3 text-sm text-[#75817B]">
                    Your itinerary is currently empty.
                  </p>
                  <Link
                    to="/destinations"
                    className="mt-4 inline-block font-semibold text-[#123B35]"
                  >
                    Explore destinations →
                  </Link>
                </div>
              ) : (
                <div className="mt-5 space-y-3">
                  {destinations.map((destination) => (
                    <div
                      key={destination.id}
                      className="flex items-center gap-3 rounded-xl bg-[#F7F6F2] p-3"
                    >
                      <MapPin size={18} className="text-[#C58B45]" />
                      <span className="font-semibold text-[#123B35]">
                        {destination.name}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </section>

            <section className="rounded-2xl border border-[#E5E7E2] bg-white p-6">
              <div className="flex items-center gap-3">
                <Receipt className="text-[#C58B45]" size={24} />
                <h2 className="text-xl font-bold text-[#123B35]">
                  Expense summary
                </h2>
              </div>

              <p className="mt-5 text-sm text-[#75817B]">
                Recorded travel expenses
              </p>
              <p className="mt-2 text-2xl font-bold text-[#123B35]">
                {new Intl.NumberFormat("en-RW", {
                  style: "currency",
                  currency: "RWF",
                  maximumFractionDigits: 0,
                }).format(totalExpenses)}
              </p>
            </section>

            <section className="rounded-2xl border border-[#E5E7E2] bg-white p-6">
              <h2 className="font-bold text-[#123B35]">
                Recent booking history
              </h2>

              {history.length === 0 ? (
                <p className="mt-3 text-sm text-[#75817B]">
                  No successful bookings yet.
                </p>
              ) : (
                <div className="mt-4 space-y-4">
                  {history.map((booking) => (
                    <div key={booking.id} className="border-b border-[#E5E7E2] pb-3">
                      <p className="font-semibold text-[#123B35]">
                        {booking.travelerName}
                      </p>
                      <p className="mt-1 text-xs text-[#75817B]">
                        {booking.id} · {booking.travelDate}
                      </p>
                      <span className="mt-2 inline-block rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                        Confirmed
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
