import { useTranslation } from "react-i18next";
import { DisplayNameForm } from "../components/forms/DisplayNameForm";
import { BackupRestoreCard } from "../components/settings/BackupRestoreCard";
import { useAppPreferences } from "../hooks/useAppPreferences";
import type { Language, ThemePreference } from "../types";

const LANGUAGES: Language[] = ["en", "bn", "ar"];
const THEMES: ThemePreference[] = ["system", "light", "dark"];

export function SettingsPage() {
  const { t } = useTranslation();
  const { language, theme, setLanguage, setTheme } = useAppPreferences();

  return (
    <section className="space-y-4">
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-slate-900">
        <h1 className="text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl dark:text-slate-100">
          {t("settings.title")}
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{t("settings.subtitle")}</p>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:items-start">
        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-slate-900">
            <DisplayNameForm mode="settings" />
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              {t("settings.preferencesTitle")}
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {t("settings.preferencesDescription")}
            </p>

            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="settings-language-select"
                  className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                >
                  {t("controls.languageLabel")}
                </label>
                <select
                  id="settings-language-select"
                  value={language}
                  onChange={(event) => setLanguage(event.target.value as Language)}
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                >
                  {LANGUAGES.map((code) => (
                    <option key={code} value={code}>
                      {t(`controls.languages.${code}`)}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="settings-theme-select"
                  className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                >
                  {t("controls.themeLabel")}
                </label>
                <select
                  id="settings-theme-select"
                  value={theme}
                  onChange={(event) => setTheme(event.target.value as ThemePreference)}
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                >
                  {THEMES.map((mode) => (
                    <option key={mode} value={mode}>
                      {t(`controls.themes.${mode}`)}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>

        <BackupRestoreCard />
      </div>
    </section>
  );
}
