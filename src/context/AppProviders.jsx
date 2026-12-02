
import { AuthProvider } from "./AuthContext";
import { PreferencesProvider } from "./PreferencesContext";

export default function AppProviders({ children }) {
  return (
    <AuthProvider>
      <PreferencesProvider>
        {children}
      </PreferencesProvider>
    </AuthProvider>
  );
}
