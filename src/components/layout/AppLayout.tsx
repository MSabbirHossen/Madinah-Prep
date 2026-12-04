import { CheckSquare, Compass, LayoutDashboard, Settings, User } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link, NavLink, Outlet } from "react-router";
import { useAppPreferences } from "../../hooks/useAppPreferences";
import type { Language, ThemePreference } from "../../types";
import { getDeveloperQrUrl } from "../../utils/developerUrl";
import { QrCodeSvg } from "../shared/QrCodeSvg";

const LANGUAGES: Language[] = ["en", "bn", "ar"];
const THEMES: ThemePreference[] = ["system", "light", "dark"];

export function AppLayout() {
  const { t } = useTranslation();
  const { language, theme, setLanguage, setTheme } = useAppPreferences();
  const developerQrUrl = getDeveloperQrUrl();

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    [
      "inline-flex items-center justify-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-medium transition-colors sm:justify-start xl:gap-2 xl:px-3 xl:py-2",
      "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600",
      isActive
        ? "bg-blue-600 text-white"
        : "text-slate-700 hover:bg-slate-200/70 dark:text-slate-200 dark:hover:bg-slate-800",
    ].join(" ");

  return (
    <div className="print-root flex min-h-screen flex-col overflow-x-clip bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <a
        href="#main-content"
        className="no-print sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-blue-600 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white focus:outline-2 focus:outline-offset-2 focus:outline-blue-600"
      >
        {t("nav.skipToContent")}
      </a>
      <header className="no-print sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-900/90">
        <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-2 px-3 py-2.5 sm:w-11/12 sm:px-5 lg:px-6 xl:gap-3">
          <Link
            to="/"
            className="flex min-w-0 items-center gap-2.5 rounded-lg xl:gap-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-600 text-white">
              <Compass className="h-5 w-5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-slate-900 sm:text-base dark:text-slate-100">
                {t("app.name")}
              </p>
              <p className="hidden truncate text-xs text-slate-600 xl:block dark:text-slate-400">
                {t("app.tagline")}
              </p>
            </div>
          </Link>

          <nav
            aria-label={t("nav.mainLabel")}
            className="order-3 grid w-full grid-cols-2 gap-1.5 sm:flex sm:w-full sm:flex-wrap sm:items-center lg:order-2 lg:w-auto"
          >
            <NavLink to="/" end className={navLinkClass}>
              <LayoutDashboard className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="truncate">{t("nav.dashboard")}</span>
            </NavLink>
            <NavLink to="/checklist" className={navLinkClass}>
              <CheckSquare className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="truncate">{t("nav.checklist")}</span>
            </NavLink>
            <NavLink to="/settings" className={navLinkClass}>
              <Settings className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="truncate">{t("nav.settings")}</span>
            </NavLink>
            <NavLink to="/developer" className={navLinkClass}>
              <User className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="truncate">{t("nav.developer")}</span>
            </NavLink>
          </nav>

          <div className="order-2 flex shrink-0 items-center gap-1.5 sm:gap-2 lg:order-3">
            <label className="sr-only" htmlFor="language-select">
              {t("controls.languageLabel")}
            </label>
            <select
              id="language-select"
              aria-label={t("controls.languageLabel")}
              value={language}
              onChange={(event) => setLanguage(event.target.value as Language)}
              className="rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-xs text-slate-800 sm:px-2.5 sm:text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            >
              {LANGUAGES.map((code) => (
                <option key={code} value={code}>
                  {t(`controls.languages.${code}`)}
                </option>
              ))}
            </select>

            <label className="sr-only" htmlFor="theme-select">
              {t("controls.themeLabel")}
            </label>
            <select
              id="theme-select"
              aria-label={t("controls.themeLabel")}
              value={theme}
              onChange={(event) => setTheme(event.target.value as ThemePreference)}
              className="rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-xs text-slate-800 sm:px-2.5 sm:text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            >
              {THEMES.map((mode) => (
                <option key={mode} value={mode}>
                  {t(`controls.themes.${mode}`)}
                </option>
              ))}
            </select>
          </div>
        </div>
      </header>

      <div className="hidden border-b-2 border-slate-300 px-4 pt-1 pb-3 print:block">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-600 text-white">
              <Compass className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-lg font-bold tracking-tight text-slate-900">{t("app.name")}</p>
              <p className="text-xs text-slate-600">{t("app.tagline")}</p>
            </div>
          </div>
          <p className="text-xs font-medium text-slate-600">
            {new Intl.DateTimeFormat(language, { dateStyle: "medium" }).format(new Date())}
          </p>
        </div>
      </div>

      <div className="print-page-table flex flex-1 flex-col">
        <main
          id="main-content"
          className="print-page-body mx-auto w-full max-w-7xl flex-1 px-3 py-4 sm:w-11/12 sm:px-5 lg:px-6 print:mx-0 print:w-full print:max-w-none print:px-0 print:py-0"
        >
          <div className="print-page-row contents">
            <div className="print-page-cell contents print:px-4 print:py-4">
              <Outlet />
            </div>
          </div>
        </main>

        <footer className="no-print border-t border-slate-200 bg-white px-3 py-3 text-xs text-slate-600 sm:px-5 sm:py-2.5 lg:px-6 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
          <div className="mx-auto flex w-full max-w-7xl flex-col gap-1.5 sm:w-11/12 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
            <p>{t("app.localPrivacyNote")}</p>
            <p className="shrink-0">
              {t("app.developerConnectPrompt")}{" "}
              <Link
                to="/developer"
                className="rounded font-medium text-blue-600 underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:text-blue-400"
              >
                {t("app.developerConnectLink")}
              </Link>
            </p>
          </div>
        </footer>

        <footer
          aria-label={t("printFooter.label")}
          className="print-page-footer hidden print:text-slate-900"
        >
          <div className="print-page-row">
            <div className="print-page-cell print:px-4 print:pt-4">
              <div className="print-avoid-break flex items-center justify-between gap-4 rounded-xl border border-slate-300 bg-slate-50 px-4 py-3">
                <div className="min-w-0 space-y-1 text-xs">
                  <p className="text-sm font-semibold text-slate-900">{t("printFooter.heading")}</p>
                  <p className="leading-relaxed text-slate-700">{t("printFooter.description")}</p>
                  <p className="text-slate-600">{t("printFooter.scanText")}</p>
                  <p className="font-mono text-[11px] break-all text-slate-600">{developerQrUrl}</p>
                </div>
                <QrCodeSvg
                  value={developerQrUrl}
                  label={t("printFooter.qrAlt")}
                  className="h-20 w-20 shrink-0 rounded-lg border border-slate-300 bg-white p-1"
                />
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
