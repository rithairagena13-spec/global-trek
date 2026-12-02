
import { Link, NavLink } from "react-router-dom";
import { Compass, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { name: "Explore", path: "/" },
    { name: "Destinations", path: "/destinations" },
    { name: "My Itinerary", path: "/itinerary" },
    { name: "My Budget", path: "/budget" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-[#E5E7E2] bg-[#F7F6F2]/95 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#123B35] text-white">
            <Compass size={23} />
          </span>
          <span className="text-xl font-bold tracking-tight text-[#123B35]">
            Global Trek
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors ${
                  isActive
                    ? "text-[#C58B45]"
                    : "text-[#75817B] hover:text-[#123B35]"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-lg p-2 text-[#123B35] md:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {menuOpen && (
        <div className="border-t border-[#E5E7E2] px-6 py-4 md:hidden">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `block py-3 text-sm font-medium ${
                  isActive ? "text-[#C58B45]" : "text-[#123B35]"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>
      )}
    </header>
  );
}
