import type { Language, ThemePreference, UserPreferences } from "../../types";

const PREFERENCES_STORAGE_KEY = "madinah-prep:preferences:v1";

const DEFAULT_PREFERENCES: UserPreferences = {
  language: "en",
  theme: "system",
};

function isLanguage(value: unknown): value is Language {
  return value === "bn" || value === "en" || value === "ar";
}

function isThemePreference(value: unknown): value is ThemePreference {
  return value === "light" || value === "dark" || value === "system";
}

/**
 * Loads user language and theme preferences safely from browser localStorage,
 * falling back to defaults when storage is unavailable or corrupted.
 */
export function loadPreferences(): UserPreferences {
  try {
    const raw = window.localStorage.getItem(PREFERENCES_STORAGE_KEY);
    if (!raw) {
      return DEFAULT_PREFERENCES;
    }

    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null) {
      return DEFAULT_PREFERENCES;
    }

    const candidate = parsed as Record<string, unknown>;
    return {
      language: isLanguage(candidate.language) ? candidate.language : DEFAULT_PREFERENCES.language,
      theme: isThemePreference(candidate.theme) ? candidate.theme : DEFAULT_PREFERENCES.theme,
    };
  } catch {
    return DEFAULT_PREFERENCES;
  }
}

/**
 * Persists user language and theme preferences safely to browser localStorage.
 */
export function savePreferences(preferences: UserPreferences): void {
  try {
    window.localStorage.setItem(PREFERENCES_STORAGE_KEY, JSON.stringify(preferences));
  } catch {
    // Ignore storage quota or restricted-mode errors so UI stays responsive.
  }
}
