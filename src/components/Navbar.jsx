
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Compass, Menu, X, ArrowUpRight } from "lucide-react";
import { usePreferences } from "../context/usePreferences";

const links = [
  { name: "Home", path: "/" },
  { name: "Destinations", path: "/destinations" },
  { name: "My Itinerary", path: "/itinerary" },
  { name: "My Budget", path: "/budget" },
  { name: "Preferences", path: "/preferences" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme } = usePreferences();
  const isDark = theme === "dark";

  const linkClass = ({ isActive }) =>
    `relative text-sm font-semibold transition-colors duration-300 ${
      isActive
        ? "text-[#C58B45]"
        : isDark
          ? "text-[#AAB8B0] hover:text-white"
          : "text-[#75817B] hover:text-[#123B35]"
    }`;

  const navBackground = isDark
    ? "border-white/10 bg-[#111C19]/65"
    : "border-white/40 bg-[#F7F6F2]/65";

  const mobileBackground = isDark
    ? "border-white/10 bg-[#111C19]/90"
    : "border-white/40 bg-[#F7F6F2]/90";

  return (
    <header
      className={`fixed left-0 top-0 z-50 w-full border-b backdrop-blur-xl transition-all duration-300 ${navBackground}`}
    >
      <nav className="mx-auto grid max-w-7xl grid-cols-[1fr_auto_1fr] items-center px-5 py-4 md:px-8">
        <Link to="/" className="flex w-fit items-center gap-2.5">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#123B35] text-white shadow-md">
            <Compass size={24} />
          </span>

          <span
            className={`text-xl font-extrabold tracking-tight ${
              isDark ? "text-white" : "text-[#123B35]"
            }`}
          >
            Global Trek<span className="text-[#C58B45]">.</span>
          </span>
        </Link>

        <div className="hidden items-center justify-center gap-7 lg:flex">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              className={linkClass}
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        <div className="hidden justify-self-end lg:block">
          <Link
            to="/destinations"
            className="inline-flex items-center gap-2 rounded-xl bg-[#123B35] px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#1D5148]"
          >
            Start exploring
            <ArrowUpRight size={17} />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((current) => !current)}
          className={`col-start-3 justify-self-end rounded-xl p-2 transition lg:hidden ${
            isDark
              ? "text-white hover:bg-white/10"
              : "text-[#123B35] hover:bg-[#123B35]/10"
          }`}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </nav>

      {menuOpen && (
        <div
          id="mobile-navigation"
          className={`border-t px-6 py-5 backdrop-blur-xl lg:hidden ${mobileBackground}`}
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {links.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === "/"}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `rounded-xl px-4 py-3 text-sm font-semibold transition ${
                    isActive
                      ? "bg-[#C58B45]/10 text-[#C58B45]"
                      : isDark
                        ? "text-[#F0F4F1] hover:bg-white/5"
                        : "text-[#123B35] hover:bg-[#123B35]/5"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}

            <Link
              to="/destinations"
              onClick={() => setMenuOpen(false)}
              className="mt-3 rounded-xl bg-[#123B35] px-4 py-3 text-center text-sm font-bold text-white"
            >
              Start exploring
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
