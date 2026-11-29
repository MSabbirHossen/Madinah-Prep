import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import ar from "./locales/ar.json";
import bn from "./locales/bn.json";
import en from "./locales/en.json";

export const resources = {
  en: { translation: en },
  bn: { translation: bn },
  ar: { translation: ar },
} as const;

export function formatMissingKeyFallback(key: string): string {
  const leaf = key.split(".").pop() ?? key;
  return leaf.replace(/([a-z])([A-Z])/g, "$1 $2").replace(/[-_]/g, " ");
}

void i18n.use(initReactI18next).init({
  resources,
  lng: "en",
  fallbackLng: "en",
  interpolation: {
    escapeValue: false,
  },
  missingKeyHandler: import.meta.env.DEV
    ? (_lngs, _ns, key) => {
        console.warn(`[i18n] Missing translation key: ${key}`);
      }
    : undefined,
  parseMissingKeyHandler: (key) => (import.meta.env.DEV ? key : formatMissingKeyFallback(key)),
  saveMissing: import.meta.env.DEV,
});

export default i18n;
