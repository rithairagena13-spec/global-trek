
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Compass,
  Globe2,
  MapPin,
  Plane,
  Sparkles,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const highlights = [
  {
    icon: Globe2,
    title: "Discover destinations",
    description: "Explore exciting places and find inspiration for your next trip.",
  },
  {
    icon: Compass,
    title: "Plan your journey",
    description: "Build a personal itinerary and organize your travel activities.",
  },
  {
    icon: MapPin,
    title: "Manage your budget",
    description: "Keep track of your estimated expenses in one convenient place.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#F7F6F2]">
      <Navbar />

      <main>
        <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:py-28">
          <div>
            <span className="mb-6 inline-flex items-center gap-2 rounded-full bg-[#C58B45]/10 px-4 py-2 text-sm font-semibold text-[#9A682F]">
              <Sparkles size={16} />
              Your journey begins here
            </span>

            <h1 className="max-w-2xl text-5xl font-bold leading-tight tracking-tight text-[#123B35] md:text-6xl">
              Explore the world,
              <span className="text-[#C58B45]"> your way.</span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-[#75817B]">
              Discover amazing destinations, organize your adventures, manage
              your travel budget, and bring your dream journeys to life with
              Global Trek.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/destinations"
                className="inline-flex items-center gap-2 rounded-xl bg-[#123B35] px-6 py-3.5 font-semibold text-white transition hover:bg-[#1B5148]"
              >
                Explore destinations
                <ArrowRight size={18} />
              </Link>

              <Link
                to="/itinerary"
                className="rounded-xl border border-[#123B35]/20 px-6 py-3.5 font-semibold text-[#123B35] transition hover:bg-[#123B35]/5"
              >
                Plan a trip
              </Link>
            </div>

            <div className="mt-12 flex items-center gap-3 text-sm text-[#75817B]">
              <Plane size={19} className="text-[#C58B45]" />
              <span>One platform. Endless possibilities.</span>
            </div>
          </div>

          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=85"
              alt="Beautiful mountain landscape surrounded by clouds"
              className="h-[420px] w-full rounded-3xl object-cover shadow-xl md:h-[520px]"
            />

            <div className="absolute -bottom-6 left-4 rounded-2xl bg-white p-5 shadow-lg md:left-8">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#C58B45]/15 text-[#9A682F]">
                  <Globe2 size={23} />
                </span>
                <div>
                  <p className="font-bold text-[#123B35]">Explore freely</p>
                  <p className="text-sm text-[#75817B]">
                    Your world, your adventure
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white px-6 py-20">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto mb-14 max-w-2xl text-center">
              <span className="text-sm font-bold uppercase tracking-widest text-[#C58B45]">
                Everything in one place
              </span>
              <h2 className="mt-3 text-3xl font-bold text-[#123B35] md:text-4xl">
                Make every journey count
              </h2>
              <p className="mt-4 leading-7 text-[#75817B]">
                Everything you need to turn travel ideas into organized
                adventures.
              </p>
            </div>

            <div className="grid gap-7 md:grid-cols-3">
              {highlights.map((item) => {
                const Icon = item.icon;

                return (
                  <article
                    key={item.title}
                    className="rounded-2xl border border-[#E5E7E2] bg-[#F7F6F2] p-8 transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                  >
                    <span className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#123B35] text-white">
                      <Icon size={27} />
                    </span>
                    <h3 className="mb-3 text-xl font-bold text-[#123B35]">
                      {item.title}
                    </h3>
                    <p className="leading-7 text-[#75817B]">
                      {item.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="bg-[#123B35] px-6 py-20 text-center text-white">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-3xl font-bold md:text-4xl">
              The world is waiting for you.
            </h2>
            <p className="mt-5 leading-7 text-white/70">
              Start exploring new destinations and create a journey worth
              remembering.
            </p>
            <Link
              to="/destinations"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[#C58B45] px-7 py-3.5 font-semibold text-white transition hover:bg-[#D49B55]"
            >
              Start exploring
              <ArrowRight size={18} />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
