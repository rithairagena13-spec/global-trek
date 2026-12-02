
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
  const {
    theme,
    currency,
    toggleTheme,
    changeCurrency,
  } = usePreferences();

  return (
    <div className="min-h-screen bg-[#F7F6F2]">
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
          <div className="rounded-2xl border border-[#E5E7E2] bg-white p-7">
            <div className="flex items-center gap-3">
              <Settings className="text-[#C58B45]" size={25} />
              <h2 className="text-xl font-bold text-[#123B35]">
                Appearance
              </h2>
            </div>

            <div className="mt-6 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
              <div>
                <h3 className="font-semibold text-[#123B35]">
                  Display theme
                </h3>
                <p className="mt-1 text-sm text-[#75817B]">
                  Choose your preferred appearance.
                </p>
              </div>

              <button
                type="button"
                onClick={toggleTheme}
                aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
                className="flex items-center justify-center gap-2 rounded-xl bg-[#123B35] px-5 py-3 font-semibold text-white"
              >
                {theme === "light" ? (
                  <>
                    <Moon size={18} /> Dark mode
                  </>
                ) : (
                  <>
                    <Sun size={18} /> Light mode
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="mt-6 rounded-2xl border border-[#E5E7E2] bg-white p-7">
            <div className="flex items-center gap-3">
              <Coins className="text-[#C58B45]" size={25} />
              <h2 className="text-xl font-bold text-[#123B35]">
                Currency
              </h2>
            </div>

            <div className="mt-6">
              <label
                htmlFor="currency"
                className="mb-2 block font-semibold text-[#123B35]"
              >
                Preferred currency
              </label>

              <select
                id="currency"
                value={currency}
                onChange={(event) => changeCurrency(event.target.value)}
                className="w-full rounded-xl border border-[#E5E7E2] bg-white px-4 py-3 outline-none focus:border-[#C58B45] sm:max-w-md"
              >
                {currencies.map((item) => (
                  <option key={item.code} value={item.code}>
                    {item.label}
                  </option>
                ))}
              </select>

              <p className="mt-3 text-sm text-[#75817B]">
                Your preference is saved automatically.
              </p>
            </div>
          </div>

          <div className="mt-6 rounded-2xl bg-[#EAEFEA] p-6">
            <h3 className="font-bold text-[#123B35]">
              Your current preferences
            </h3>
            <p className="mt-2 text-sm text-[#75817B]">
              Theme: {theme === "light" ? "Light" : "Dark"}
            </p>
            <p className="mt-1 text-sm text-[#75817B]">
              Currency: {currency}
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
