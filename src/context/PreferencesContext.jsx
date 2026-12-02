
import { useEffect, useMemo, useState } from "react";
import { PreferencesContext } from "./PreferencesContextValue";

const loadPreference = (key, fallback) => {
  try {
    return localStorage.getItem(key) || fallback;
  } catch {
    return fallback;
  }
};

export function PreferencesProvider({ children }) {
  const [theme, setTheme] = useState(() =>
    loadPreference("globalTrekTheme", "light"),
  );

  const [currency, setCurrency] = useState(() =>
    loadPreference("globalTrekCurrency", "RWF"),
  );

  const toggleTheme = () => {
    setTheme((current) => current === "light" ? "dark" : "light");
  };

  const changeCurrency = (newCurrency) => {
    setCurrency(newCurrency);
  };

  useEffect(() => {
    try {
      localStorage.setItem("globalTrekTheme", theme);
      localStorage.setItem("globalTrekCurrency", currency);
    } catch {
      // Storage may be unavailable.
    }

    document.documentElement.dataset.theme = theme;
  }, [theme, currency]);

  const value = useMemo(
    () => ({
      theme,
      currency,
      toggleTheme,
      changeCurrency,
    }),
    [theme, currency],
  );

  return (
    <PreferencesContext.Provider value={value}>
      {children}
    </PreferencesContext.Provider>
  );
}
