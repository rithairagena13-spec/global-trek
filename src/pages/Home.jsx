
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Compass,
  Globe2,
  MapPin,
  Plane,
  Sparkles,
  Wallet,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { usePreferences } from "../context/usePreferences";

const highlights = [
  {
    icon: Globe2,
    number: "01",
    title: "Discover destinations",
    description:
      "Explore countries, discover beautiful places, and find inspiration for your next adventure.",
    path: "/destinations",
  },
  {
    icon: Compass,
    number: "02",
    title: "Plan your journey",
    description:
      "Build your personal itinerary and keep all your travel destinations organized.",
    path: "/itinerary",
  },
  {
    icon: Wallet,
    number: "03",
    title: "Manage your budget",
    description:
      "Track your expenses, manage your travel budget, and stay financially prepared.",
    path: "/budget",
  },
];

export default function Home() {
  const { theme } = usePreferences();
  const isDark = theme === "dark";

  const page = isDark ? "bg-[#111C19] text-[#F0F4F1]" : "bg-[#F7F6F2] text-[#26332F]";
  const heading = isDark ? "text-[#F0F4F1]" : "text-[#123B35]";
  const muted = isDark ? "text-[#AAB8B0]" : "text-[#75817B]";
  const surface = isDark
    ? "border-[#35463F] bg-[#1C2B26]"
    : "border-[#E5E7E2] bg-white";

  return (
    <div className={`min-h-screen overflow-hidden transition-colors duration-300 ${page}`}>
      <Navbar />

      <main>
        <section className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 py-16 md:px-8 lg:grid-cols-2 lg:gap-10 lg:py-24">
          <div className="relative z-10 landing-reveal">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#C58B45]/25 bg-[#C58B45]/10 px-4 py-2 text-sm font-bold text-[#C58B45]">
              <Sparkles size={16} />
              YOUR NEXT ADVENTURE STARTS HERE
            </span>

            <h1 className={`mt-7 max-w-2xl text-5xl font-extrabold leading-[1.12] tracking-tight md:text-6xl lg:text-7xl ${heading}`}>
              Discover the world.
              <span className="mt-2 block text-[#C58B45]">
                Create your story.
              </span>
            </h1>

            <p className={`mt-7 max-w-xl text-base leading-8 md:text-lg ${muted}`}>
              From breathtaking destinations to unforgettable experiences,
              Global Trek gives you one place to discover, plan, and manage
              your next journey.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/destinations"
                className="group inline-flex items-center gap-3 rounded-xl bg-[#123B35] px-7 py-4 font-bold text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-[#1D5148]"
              >
                Explore destinations
                <ArrowRight size={19} className="transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                to="/itinerary"
                className={`inline-flex items-center gap-2 rounded-xl border px-7 py-4 font-bold transition duration-300 hover:-translate-y-1 ${
                  isDark
                    ? "border-[#A5C8B8]/30 text-[#F0F4F1] hover:bg-white/5"
                    : "border-[#123B35]/20 text-[#123B35] hover:bg-white"
                }`}
              >
                Plan my trip
                <ArrowUpRight size={18} />
              </Link>
            </div>

            <div className="mt-12 flex items-center gap-4">
              <div className="flex -space-x-2">
                <span className={`flex h-10 w-10 items-center justify-center rounded-full border-2 ${isDark ? "border-[#111C19]" : "border-[#F7F6F2]"} bg-[#123B35] text-white`}>
                  <Globe2 size={17} />
                </span>
                <span className={`flex h-10 w-10 items-center justify-center rounded-full border-2 ${isDark ? "border-[#111C19]" : "border-[#F7F6F2]"} bg-[#C58B45] text-white`}>
                  <Plane size={17} />
                </span>
                <span className={`flex h-10 w-10 items-center justify-center rounded-full border-2 ${isDark ? "border-[#111C19]" : "border-[#F7F6F2]"} bg-[#75817B] text-white`}>
                  <MapPin size={17} />
                </span>
              </div>
              <p className={`text-sm font-medium ${muted}`}>
                Discover. Plan. Explore.
              </p>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl landing-image-reveal">
            <div className="absolute -right-10 -top-10 h-56 w-56 rounded-full bg-[#C58B45]/15 blur-3xl" />

            <div className="relative grid grid-cols-5 gap-3">
              <div className="col-span-3 overflow-hidden rounded-[2rem] shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=85"
                  alt="Majestic mountain landscape"
                  className="h-[390px] w-full object-cover transition duration-700 hover:scale-105 md:h-[480px]"
                />
              </div>

              <div className="col-span-2 flex flex-col gap-3 pt-12">
                <div className="overflow-hidden rounded-[1.5rem] shadow-xl">
                  <img
                    src="https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=700&q=85"
                    alt="Colorful coastal Italian village"
                    className="h-48 w-full object-cover transition duration-700 hover:scale-110"
                  />
                </div>

                <div className="overflow-hidden rounded-[1.5rem] shadow-xl">
                  <img
                    src="https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=700&q=85"
                    alt="Beautiful tropical island destination"
                    className="h-48 w-full object-cover transition duration-700 hover:scale-110"
                  />
                </div>
              </div>
            </div>

            <div className={`landing-float absolute -bottom-7 left-2 rounded-2xl border p-4 shadow-xl md:-left-10 md:p-5 ${surface}`}>
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#C58B45]/15 text-[#C58B45]">
                  <Compass size={25} />
                </span>
                <div>
                  <p className={`font-extrabold ${heading}`}>Your journey</p>
                  <p className={`text-xs ${muted}`}>Begins with discovery</p>
                </div>
              </div>
            </div>

            <div className="landing-float-delayed absolute -right-2 top-5 rounded-2xl bg-[#123B35] p-4 text-white shadow-xl md:-right-8">
              <Globe2 size={23} className="text-[#C58B45]" />
              <p className="mt-2 text-sm font-bold">Explore more</p>
              <p className="text-xs text-white/60">Go beyond ordinary</p>
            </div>
          </div>
        </section>

        <section className={`border-y px-6 py-8 transition-colors duration-300 ${surface}`}>
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-7 text-center sm:grid-cols-3">
            <div>
              <Globe2 className="mx-auto text-[#C58B45]" size={25} />
              <p className={`mt-2 font-bold ${heading}`}>Discover the world</p>
            </div>
            <div>
              <Compass className="mx-auto text-[#C58B45]" size={25} />
              <p className={`mt-2 font-bold ${heading}`}>Organize your journeys</p>
            </div>
            <div>
              <Wallet className="mx-auto text-[#C58B45]" size={25} />
              <p className={`mt-2 font-bold ${heading}`}>Travel with a plan</p>
            </div>
          </div>
        </section>

        <section className="px-6 py-24 md:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto mb-14 max-w-2xl text-center landing-reveal">
              <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-[#C58B45]">
                The Global Trek experience
              </span>
              <h2 className={`mt-4 text-3xl font-extrabold md:text-5xl ${heading}`}>
                Everything you need for your next journey.
              </h2>
              <p className={`mt-5 leading-8 ${muted}`}>
                Bring your travel planning together in one simple and
                convenient platform.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {highlights.map((item, index) => {
                const Icon = item.icon;

                return (
                  <article
                    key={item.number}
                    className={`landing-card landing-delay-${index + 1} rounded-3xl border p-8 transition duration-300 hover:-translate-y-2 hover:shadow-xl ${surface}`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#123B35] text-white">
                        <Icon size={26} />
                      </span>
                      <span className="text-sm font-bold tracking-widest text-[#C58B45]">
                        {item.number}
                      </span>
                    </div>

                    <h3 className={`mt-8 text-xl font-extrabold ${heading}`}>
                      {item.title}
                    </h3>
                    <p className={`mt-4 leading-7 ${muted}`}>
                      {item.description}
                    </p>
                    <Link
                      to={item.path}
                      className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-[#C58B45] hover:gap-3"
                    >
                      Discover more <ArrowRight size={16} />
                    </Link>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden bg-[#123B35] px-6 py-24 text-center text-white">
          <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-[#C58B45]/15 blur-3xl" />
          <div className="absolute -bottom-28 -right-20 h-80 w-80 rounded-full bg-white/5 blur-3xl" />

          <div className="relative mx-auto max-w-3xl landing-reveal">
            <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-[#C58B45]">
              Your adventure awaits
            </span>
            <h2 className="mt-5 text-4xl font-extrabold leading-tight md:text-5xl">
              The world is waiting.
              <span className="block text-[#C58B45]">Where will you go?</span>
            </h2>
            <p className="mt-6 leading-8 text-white/70">
              Start discovering new destinations and turn your travel
              inspiration into a well-organized journey.
            </p>
            <Link
              to="/destinations"
              className="mt-9 inline-flex items-center gap-3 rounded-xl bg-[#C58B45] px-8 py-4 font-bold text-white transition duration-300 hover:-translate-y-1 hover:bg-[#D49B55]"
            >
              Start exploring <ArrowRight size={19} />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
