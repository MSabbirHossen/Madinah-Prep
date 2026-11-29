import { useEffect, useState, type ReactNode } from "react";
import i18n from "../../i18n";
import { loadPreferences, savePreferences } from "../../services/storage/preferences";
import type { Language, ThemePreference, UserPreferences } from "../../types";
import { AppPreferencesContext } from "./AppPreferencesContext";

function resolveDarkMode(theme: ThemePreference): boolean {
  if (theme === "dark") {
    return true;
  }
  if (theme === "light") {
    return false;
  }
  if (typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

export function AppPreferencesProvider({ children }: { children: ReactNode }) {
  const [preferences, setPreferences] = useState<UserPreferences>(() => loadPreferences());
  const isRtl = preferences.language === "ar";

  useEffect(() => {
    document.documentElement.lang = preferences.language;
    document.documentElement.dir = isRtl ? "rtl" : "ltr";
    void i18n.changeLanguage(preferences.language);
  }, [preferences.language, isRtl]);

  useEffect(() => {
    const applyTheme = () => {
      document.documentElement.classList.toggle("dark", resolveDarkMode(preferences.theme));
    };

    applyTheme();

    if (preferences.theme !== "system" || typeof window.matchMedia !== "function") {
      return undefined;
    }

    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    mediaQuery.addEventListener("change", applyTheme);
    return () => mediaQuery.removeEventListener("change", applyTheme);
  }, [preferences.theme]);

  const setLanguage = (language: Language) => {
    setPreferences((prev) => {
      const next: UserPreferences = { ...prev, language };
      savePreferences(next);
      return next;
    });
  };

  const setTheme = (theme: ThemePreference) => {
    setPreferences((prev) => {
      const next: UserPreferences = { ...prev, theme };
      savePreferences(next);
      return next;
    });
  };

  return (
    <AppPreferencesContext.Provider
      value={{
        language: preferences.language,
        theme: preferences.theme,
        isRtl,
        setLanguage,
        setTheme,
      }}
    >
      {children}
    </AppPreferencesContext.Provider>
  );
}
