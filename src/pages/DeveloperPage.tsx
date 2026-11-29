import { ExternalLink } from "lucide-react";
import { useTranslation } from "react-i18next";

const DEVELOPER_LINKS = [
  { key: "portfolioLabel", href: "https://msabbirhossen.github.io" },
  { key: "githubLabel", href: "https://github.com/MSabbirHossen" },
  { key: "linkedinLabel", href: "https://www.linkedin.com/in/sabb1rhossen/" },
] as const;

export function DeveloperPage() {
  const { t } = useTranslation();

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
      <h1 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
        {t("developer.title")}
      </h1>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{t("developer.subtitle")}</p>

      <dl className="mt-6 divide-y divide-slate-200 border-t border-slate-200 dark:divide-slate-800 dark:border-slate-800">
        <div className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between">
          <dt className="text-sm font-medium text-slate-600 dark:text-slate-400">
            {t("developer.nameLabel")}
          </dt>
          <dd className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            {t("developer.nameValue")}
          </dd>
        </div>

        <div className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between">
          <dt className="text-sm font-medium text-slate-600 dark:text-slate-400">
            {t("developer.roleLabel")}
          </dt>
          <dd className="text-sm text-slate-900 dark:text-slate-100">{t("developer.roleValue")}</dd>
        </div>

        {DEVELOPER_LINKS.map(({ key, href }) => (
          <div
            key={key}
            className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between"
          >
            <dt className="text-sm font-medium text-slate-600 dark:text-slate-400">
              {t(`developer.${key}`)}
            </dt>
            <dd className="min-w-0 text-sm">
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex max-w-full items-center gap-1.5 break-all font-medium text-blue-600 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:text-blue-400"
              >
                <span>{href}</span>
                <ExternalLink
                  className="h-3.5 w-3.5 shrink-0 rtl:-scale-x-100"
                  aria-hidden="true"
                />
              </a>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
