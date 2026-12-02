
import { useMemo, useState } from "react";
import { PreferencesContext } from "./PreferencesContextValue";

export function PreferencesProvider({ children }) {
  const [theme, setTheme] = useState("light");
  const [currency, setCurrency] = useState("RWF");

  const toggleTheme = () => {
    setTheme((current) => current === "light" ? "dark" : "light");
  };

  const changeCurrency = (newCurrency) => {
    setCurrency(newCurrency);
  };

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
