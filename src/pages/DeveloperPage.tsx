import { ExternalLink } from "lucide-react";
import { useTranslation } from "react-i18next";
import {
  PlatformBrandIcon,
  type DeveloperPlatformKey,
} from "../components/shared/PlatformBrandIcon";

const DEVELOPER_LINKS: ReadonlyArray<{
  key: DeveloperPlatformKey;
  href: string;
  external: boolean;
}> = [
  {
    key: "telegramLabel",
    href: "https://t.me/sabb1rhossen",
    external: true,
  },
  {
    key: "whatsappLabel",
    href: "https://wa.me/+8801773511874",
    external: true,
  },
  {
    key: "emailLabel",
    href: "mailto:mshossen724@gmail.com",
    external: false,
  },
  {
    key: "portfolioLabel",
    href: "https://msabbirhossen.github.io",
    external: true,
  },
  {
    key: "githubLabel",
    href: "https://github.com/MSabbirHossen",
    external: true,
  },
  {
    key: "youtubeLabel",
    href: "https://youtube.com/@sabb1rhossen",
    external: true,
  },
  {
    key: "facebookLabel",
    href: "https://web.facebook.com/sabb1rhossen/",
    external: true,
  },
  {
    key: "linkedinLabel",
    href: "https://www.linkedin.com/in/sabb1rhossen/",
    external: true,
  },
  {
    key: "discordLabel",
    href: "https://discord.com/users/1330872545330860154",
    external: true,
  },
];

export function DeveloperPage() {
  const { t } = useTranslation();

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
      <h1 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
        {t("developer.title")}
      </h1>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{t("developer.subtitle")}</p>

      <dl className="mt-6 divide-y divide-slate-200 border-y border-slate-200 dark:divide-slate-800 dark:border-slate-800">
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
      </dl>

      <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {DEVELOPER_LINKS.map(({ key, href, external }) => (
          <a
            key={key}
            href={href}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
            className="group flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3.5 text-base font-medium text-slate-800 transition-all duration-150 hover:-translate-y-0.5 hover:border-blue-400 hover:bg-white hover:text-blue-600 hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-100 dark:hover:border-blue-700 dark:hover:bg-slate-800/80 dark:hover:text-blue-400"
          >
            <span className="flex min-w-0 items-center gap-3.5">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white shadow-xs ring-1 ring-slate-200/80 transition-transform duration-150 group-hover:scale-105 dark:bg-slate-900 dark:ring-slate-700">
                <PlatformBrandIcon platform={key} />
              </span>
              <span className="truncate">{t(`developer.${key}`)}</span>
            </span>

            {external && (
              <ExternalLink
                className="h-3.5 w-3.5 shrink-0 text-slate-400 transition-colors group-hover:text-blue-600 rtl:-scale-x-100 dark:text-slate-500 dark:group-hover:text-blue-400"
                aria-hidden="true"
              />
            )}
          </a>
        ))}
      </div>
    </section>
  );
}
