
import { Compass, Globe, Mail } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-[#123B35] text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <Link to="/" className="mb-4 flex items-center gap-2">
            <Compass size={26} className="text-[#C58B45]" />
            <span className="text-xl font-bold">Global Trek</span>
          </Link>
          <p className="max-w-xs text-sm leading-6 text-white/70">
            Discover destinations, plan unforgettable adventures, and explore
            the world with confidence.
          </p>
        </div>

        <div>
          <h2 className="mb-4 font-semibold text-[#C58B45]">Quick Links</h2>
          <div className="flex flex-col gap-3 text-sm text-white/70">
            <Link to="/" className="hover:text-white">Explore</Link>
            <Link to="/destinations" className="hover:text-white">Destinations</Link>
            <Link to="/itinerary" className="hover:text-white">My Itinerary</Link>
            <Link to="/budget" className="hover:text-white">My Budget</Link>
          </div>
        </div>

        <div>
          <h2 className="mb-4 font-semibold text-[#C58B45]">Explore More</h2>
          <div className="flex flex-col gap-4 text-sm text-white/70">
            <p className="flex items-center gap-2">
              <Globe size={17} />
              Discover the world
            </p>
            <p className="flex items-center gap-2">
              <Mail size={17} />
              Your next adventure starts here
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-white/15 px-6 py-5 text-center text-sm text-white/60">
        © {new Date().getFullYear()} Global Trek. All rights reserved.
      </div>
    </footer>
  );
}
