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
  saveMissing: import.meta.env.DEV,
});

export default i18n;
