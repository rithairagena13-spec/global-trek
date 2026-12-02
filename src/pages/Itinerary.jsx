
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import {
  MapPin,
  Trash2,
  Compass,
  CalendarDays,
  ArrowRight,
  X,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  destinationRemoved,
  itineraryCleared,
} from "../features/itinerary/itinerarySlice";

export default function Itinerary() {
  const dispatch = useDispatch();

  const destinations = useSelector(
    (state) => state.itinerary.items,
  );

  const handleRemove = (id) => {
    dispatch(destinationRemoved(id));
  };

  const handleClear = () => {
    dispatch(itineraryCleared());
  };

  return (
    <div className="min-h-screen bg-[#F7F6F2]">
      <Navbar />

      <main>
        <section className="bg-[#123B35] px-6 py-16 text-white md:py-20">
          <div className="mx-auto max-w-7xl">
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#C58B45]">
              Your travel plans
            </span>

            <h1 className="mt-4 text-4xl font-bold md:text-5xl">
              My Itinerary
            </h1>

            <p className="mt-4 max-w-2xl leading-7 text-white/70">
              Bring your travel dreams together. Manage your selected
              destinations and start planning your next adventure.
            </p>

            <div className="mt-8 flex items-center gap-3">
              <div className="rounded-xl bg-white/10 p-3">
                <MapPin size={24} className="text-[#C58B45]" />
              </div>

              <div>
                <p className="text-2xl font-bold">
                  {destinations.length}
                </p>
                <p className="text-sm text-white/60">
                  {destinations.length === 1
                    ? "Saved destination"
                    : "Saved destinations"}
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-14">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-2xl font-bold text-[#123B35]">
                Your selected destinations
              </h2>
              <p className="mt-2 text-sm text-[#75817B]">
                All the places you've added to your travel plans.
              </p>
            </div>

            {destinations.length > 0 && (
              <button
                type="button"
                onClick={handleClear}
                className="flex items-center justify-center gap-2 rounded-xl border border-red-200 px-4 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-50"
              >
                <Trash2 size={17} />
                Clear itinerary
              </button>
            )}
          </div>

          {destinations.length === 0 ? (
            <div className="rounded-2xl border border-[#E5E7E2] bg-white px-6 py-16 text-center shadow-sm">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#F7F6F2]">
                <Compass size={32} className="text-[#C58B45]" />
              </div>

              <h3 className="mt-6 text-xl font-bold text-[#123B35]">
                Your itinerary is waiting!
              </h3>

              <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-[#75817B]">
                You haven't added any destinations yet. Explore the world
                and save the places you'd love to visit.
              </p>

              <Link
                to="/destinations"
                className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#123B35] px-6 py-3 font-semibold text-white transition hover:bg-[#1D5148]"
              >
                Explore destinations
                <ArrowRight size={18} />
              </Link>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {destinations.map((destination) => (
                <article
                  key={destination.id}
                  className="overflow-hidden rounded-2xl border border-[#E5E7E2] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="relative h-48 bg-[#E5E7E2]">
                    {destination.image && (
                      <img
                        src={destination.image}
                        alt={`Flag of ${destination.name}`}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    )}

                    <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#123B35]">
                      {destination.region}
                    </span>
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-bold text-[#123B35]">
                      {destination.name}
                    </h3>

                    <p className="mt-3 flex items-center gap-2 text-sm text-[#75817B]">
                      <MapPin size={17} className="text-[#C58B45]" />
                      {destination.capital}
                    </p>

                    <div className="mt-5 flex items-center justify-between border-t border-[#E5E7E2] pt-4">
                      <span className="flex items-center gap-2 text-sm text-[#75817B]">
                        <CalendarDays size={16} />
                        Saved destination
                      </span>

                      <button
                        type="button"
                        onClick={() => handleRemove(destination.id)}
                        aria-label={`Remove ${destination.name} from itinerary`}
                        className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-50"
                      >
                        <X size={16} />
                        Remove
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {destinations.length > 0 && (
            <div className="mt-10 rounded-2xl bg-[#EAEFEA] p-6 md:flex md:items-center md:justify-between">
              <div>
                <h3 className="font-bold text-[#123B35]">
                  Ready for more adventures?
                </h3>
                <p className="mt-1 text-sm text-[#75817B]">
                  Discover more destinations to add to your itinerary.
                </p>
              </div>

              <Link
                to="/destinations"
                className="mt-4 inline-flex items-center gap-2 font-semibold text-[#123B35] hover:text-[#C58B45] md:mt-0"
              >
                Explore more
                <ArrowRight size={18} />
              </Link>
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}
