import { createContext } from "react";
import type { Language, ThemePreference } from "../../types";

export interface AppPreferencesContextValue {
  language: Language;
  theme: ThemePreference;
  isRtl: boolean;
  setLanguage: (language: Language) => void;
  setTheme: (theme: ThemePreference) => void;
}

export const AppPreferencesContext = createContext<AppPreferencesContextValue | null>(null);
