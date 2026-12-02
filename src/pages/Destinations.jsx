
import { useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import {
  Search,
  MapPin,
  Users,
  Compass,
  Plus,
  Check,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import useDestinations from "../hooks/useDestinations";
import { destinationAdded } from "../features/itinerary/itinerarySlice";
import { usePreferences } from "../context/usePreferences";

const regions = ["All", "Africa", "Americas", "Asia", "Europe", "Oceania"];

export default function Destinations() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { theme } = usePreferences();
  const isDark = theme === "dark";

  const search = searchParams.get("search") || "";
  const selectedRegion = searchParams.get("region") || "All";

  const dispatch = useDispatch();

  const itineraryItems = useSelector(
    (state) => state.itinerary.items,
  );

  const {
    data: destinations = [],
    isLoading,
    isError,
    error,
  } = useDestinations();

  const page = isDark ? "bg-[#111C19] text-[#F0F4F1]" : "bg-[#F7F6F2] text-[#26332F]";
  const heading = isDark ? "text-[#F0F4F1]" : "text-[#123B35]";
  const muted = isDark ? "text-[#AAB8B0]" : "text-[#75817B]";
  const surface = isDark
    ? "border-[#35463F] bg-[#1C2B26]"
    : "border-[#E5E7E2] bg-white";

  const updateFilters = (key, value) => {
    const nextParams = new URLSearchParams(searchParams);

    if (!value || value === "All") {
      nextParams.delete(key);
    } else {
      nextParams.set(key, value);
    }

    setSearchParams(nextParams);
  };

  const filteredDestinations = useMemo(() => {
    return destinations.filter((destination) => {
      const matchesSearch =
        destination.name.toLowerCase().includes(search.toLowerCase()) ||
        destination.capital.toLowerCase().includes(search.toLowerCase());

      const matchesRegion =
        selectedRegion === "All" ||
        destination.region === selectedRegion;

      return matchesSearch && matchesRegion;
    });
  }, [destinations, search, selectedRegion]);

  return (
    <div className={`min-h-screen transition-colors duration-300 ${page}`}>
      <Navbar />

      <main>
        <section className="bg-[#123B35] px-6 py-16 text-center text-white md:py-24">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#C58B45]">
            Discover the world
          </span>
          <h1 className="mt-4 text-4xl font-bold md:text-5xl">
            Find your next destination
          </h1>
          <p className="mx-auto mt-5 max-w-2xl leading-7 text-white/70">
            Explore countries, discover new cultures, and find inspiration
            for your next unforgettable adventure.
          </p>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-14">
          <div className="mb-9 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className={`text-2xl font-bold ${heading}`}>
                Explore destinations
              </h2>
              <p className={`mt-2 text-sm ${muted}`}>
                Discover places from around the globe.
              </p>
              <p className="mt-2 text-sm font-semibold text-[#C58B45]">
                {itineraryItems.length} destinations in your itinerary
              </p>
            </div>

            <div className="relative w-full md:max-w-sm">
              <Search
                size={19}
                className={`absolute left-4 top-1/2 -translate-y-1/2 ${muted}`}
              />
              <input
                type="search"
                value={search}
                onChange={(event) =>
                  updateFilters("search", event.target.value)
                }
                placeholder="Search country or capital..."
                aria-label="Search destinations"
                className={`w-full rounded-xl border py-3 pl-11 pr-4 outline-none transition focus:border-[#C58B45] ${
                  isDark
                    ? "border-[#35463F] bg-[#1C2B26] text-white placeholder:text-[#82948A]"
                    : "border-[#E5E7E2] bg-white text-[#26332F]"
                }`}
              />
            </div>
          </div>

          <div className="mb-9 flex flex-wrap gap-2">
            {regions.map((region) => (
              <button
                key={region}
                type="button"
                aria-pressed={selectedRegion === region}
                onClick={() => updateFilters("region", region)}
                className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                  selectedRegion === region
                    ? "bg-[#123B35] text-white"
                    : isDark
                      ? "border border-[#35463F] bg-[#1C2B26] text-[#AAB8B0] hover:border-[#A5C8B8] hover:text-white"
                      : "border border-[#E5E7E2] bg-white text-[#75817B] hover:border-[#123B35] hover:text-[#123B35]"
                }`}
              >
                {region}
              </button>
            ))}
          </div>

          {isLoading && (
            <div className="py-20 text-center">
              <div className={`mx-auto h-10 w-10 animate-spin rounded-full border-4 ${
                isDark
                  ? "border-[#35463F] border-t-[#C58B45]"
                  : "border-[#E5E7E2] border-t-[#123B35]"
              }`} />
              <p className={`mt-4 ${muted}`}>
                Discovering destinations...
              </p>
            </div>
          )}

          {isError && (
            <div className={`rounded-2xl border p-8 text-center ${
              isDark
                ? "border-red-900 bg-red-950/30"
                : "border-red-200 bg-red-50"
            }`}>
              <p className="font-semibold text-red-600">
                Unable to load destinations.
              </p>
              <p className="mt-2 text-sm text-red-500">
                {error.message}
              </p>
            </div>
          )}

          {!isLoading && !isError && (
            <>
              <p className={`mb-6 text-sm ${muted}`}>
                Showing {filteredDestinations.length} destinations
              </p>

              {filteredDestinations.length === 0 ? (
                <div className={`rounded-2xl border p-12 text-center ${surface}`}>
                  <Compass size={35} className="mx-auto text-[#C58B45]" />
                  <h3 className={`mt-4 text-lg font-bold ${heading}`}>
                    No destinations found
                  </h3>
                  <p className={`mt-2 text-sm ${muted}`}>
                    Try another search or select a different region.
                  </p>
                </div>
              ) : (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {filteredDestinations.map((destination) => {
                    const isAdded = itineraryItems.some(
                      (item) => item.id === destination.id,
                    );

                    return (
                      <article
                        key={destination.id}
                        className={`group overflow-hidden rounded-2xl border transition duration-300 hover:-translate-y-1 hover:shadow-xl ${surface}`}
                      >
                        <div className={`relative h-48 overflow-hidden ${
                          isDark ? "bg-[#263A32]" : "bg-[#E5E7E2]"
                        }`}>
                          {destination.image && (
                            <img
                              src={destination.image}
                              alt={`Flag of ${destination.name}`}
                              loading="lazy"
                              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                            />
                          )}
                          <span className="absolute bottom-3 left-3 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-[#123B35]">
                            {destination.continent}
                          </span>
                        </div>

                        <div className="p-6">
                          <h3 className={`text-xl font-bold ${heading}`}>
                            {destination.name}
                          </h3>

                          <p className={`mt-2 flex items-center gap-2 text-sm ${muted}`}>
                            <MapPin size={16} className="text-[#C58B45]" />
                            {destination.capital}
                          </p>

                          <div className={`mt-5 flex items-center justify-between border-t pt-4 ${
                            isDark ? "border-[#35463F]" : "border-[#E5E7E2]"
                          }`}>
                            <span className={`text-sm ${muted}`}>
                              {destination.region}
                            </span>
                            <span className={`flex items-center gap-1 text-xs ${muted}`}>
                              <Users size={14} />
                              {destination.population.toLocaleString()}
                            </span>
                          </div>

                          <button
                            type="button"
                            disabled={isAdded}
                            onClick={() => dispatch(destinationAdded(destination))}
                            className={`mt-5 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                              isAdded
                                ? isDark
                                  ? "cursor-not-allowed bg-[#35463F] text-[#A5C8B8]"
                                  : "cursor-not-allowed bg-[#E8EEE9] text-[#123B35]"
                                : "bg-[#123B35] text-white hover:bg-[#1D5148]"
                            }`}
                          >
                            {isAdded ? (
                              <>
                                <Check size={17} />
                                Added to Itinerary
                              </>
                            ) : (
                              <>
                                <Plus size={17} />
                                Add to Itinerary
                              </>
                            )}
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}
