
import { Settings, Sun, Moon, Coins } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { usePreferences } from "../context/usePreferences";

const currencies = [
  { code: "RWF", label: "Rwandan Franc (RWF)" },
  { code: "USD", label: "US Dollar (USD)" },
  { code: "EUR", label: "Euro (EUR)" },
  { code: "GBP", label: "British Pound (GBP)" },
  { code: "KES", label: "Kenyan Shilling (KES)" },
];

export default function Preferences() {
  const { theme, currency, toggleTheme, changeCurrency } =
    usePreferences();

  const isDark = theme === "dark";

  const page = isDark
    ? "bg-[#111C19] text-[#F0F4F1]"
    : "bg-[#F7F6F2] text-[#26332F]";

  const surface = isDark
    ? "border-[#35463F] bg-[#1C2B26]"
    : "border-[#E5E7E2] bg-white";

  const heading = isDark ? "text-[#F0F4F1]" : "text-[#123B35]";
  const muted = isDark ? "text-[#AAB8B0]" : "text-[#75817B]";

  const field = isDark
    ? "border-[#35463F] bg-[#111C19] text-[#F0F4F1]"
    : "border-[#E5E7E2] bg-white text-[#26332F]";

  return (
    <div className={`min-h-screen transition-colors duration-300 ${page}`}>
      <Navbar />

      <main>
        <section className="bg-[#123B35] px-6 py-16 text-white">
          <div className="mx-auto max-w-5xl">
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#C58B45]">
              Customize your experience
            </span>

            <h1 className="mt-4 text-4xl font-bold">
              Preferences
            </h1>

            <p className="mt-4 text-white/70">
              Adjust your Global Trek experience.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-6 py-12">
          <div className={`rounded-2xl border p-7 transition-colors duration-300 ${surface}`}>
            <div className="flex items-center gap-3">
              <Settings className="text-[#C58B45]" size={25} />
              <h2 className={`text-xl font-bold ${heading}`}>
                Appearance
              </h2>
            </div>

            <div className="mt-6 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
              <div>
                <h3 className={`font-semibold ${heading}`}>
                  Display theme
                </h3>

                <p className={`mt-1 text-sm ${muted}`}>
                  Choose your preferred appearance.
                </p>
              </div>

              <button
                type="button"
                onClick={toggleTheme}
                aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
                className="flex items-center justify-center gap-2 rounded-xl bg-[#123B35] px-5 py-3 font-semibold text-white transition-colors hover:bg-[#1B5148]"
              >
                {isDark ? (
                  <>
                    <Sun size={18} />
                    Light mode
                  </>
                ) : (
                  <>
                    <Moon size={18} />
                    Dark mode
                  </>
                )}
              </button>
            </div>
          </div>

          <div className={`mt-6 rounded-2xl border p-7 transition-colors duration-300 ${surface}`}>
            <div className="flex items-center gap-3">
              <Coins className="text-[#C58B45]" size={25} />

              <h2 className={`text-xl font-bold ${heading}`}>
                Currency
              </h2>
            </div>

            <div className="mt-6">
              <label
                htmlFor="currency"
                className={`mb-2 block font-semibold ${heading}`}
              >
                Preferred currency
              </label>

              <select
                id="currency"
                value={currency}
                onChange={(event) => changeCurrency(event.target.value)}
                className={`w-full rounded-xl border px-4 py-3 outline-none transition-colors focus:border-[#C58B45] sm:max-w-md ${field}`}
              >
                {currencies.map((item) => (
                  <option key={item.code} value={item.code}>
                    {item.label}
                  </option>
                ))}
              </select>

              <p className={`mt-3 text-sm ${muted}`}>
                Your preference is saved automatically.
              </p>
            </div>
          </div>

          <div
            className={`mt-6 rounded-2xl border p-6 transition-colors duration-300 ${surface}`}
          >
            <h3 className={`font-bold ${heading}`}>
              Your current preferences
            </h3>

            <p className={`mt-2 text-sm ${muted}`}>
              Theme: {isDark ? "Dark" : "Light"}
            </p>

            <p className={`mt-1 text-sm ${muted}`}>
              Currency: {currency}
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
