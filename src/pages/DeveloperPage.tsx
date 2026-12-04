import { ChevronDown, ChevronUp, ExternalLink, MapPin } from "lucide-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import developerAvatar from "../assets/developer-avatar.jpg";
import { useAppPreferences } from "../hooks/useAppPreferences";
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
    key: "whatsappLabel",
    href: "https://wa.me/+8801773511874",
    external: true,
  },
  {
    key: "facebookLabel",
    href: "https://web.facebook.com/sabb1rhossen/",
    external: true,
  },
  {
    key: "portfolioLabel",
    href: "https://msabbirhossen.github.io",
    external: true,
  },
  {
    key: "telegramLabel",
    href: "https://t.me/sabb1rhossen",
    external: true,
  },
  {
    key: "emailLabel",
    href: "mailto:mshossen724@gmail.com",
    external: false,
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

const CORE_IDENTITY_ENTRIES = [
  { labelKey: "developerLabel", textKey: "developerText" },
  { labelKey: "studentLabel", textKey: "studentText" },
  { labelKey: "researchLabel", textKey: "researchText" },
  { labelKey: "mentorLabel", textKey: "mentorText" },
] as const;

const ROLE_LINE_KEYS = ["line1", "line2", "line3", "line4"] as const;

function splitGraphemes(text: string): string[] {
  const IntlWithSegmenter = Intl as typeof Intl & {
    Segmenter?: new (
      locale?: string,
      options?: { granularity: "grapheme" },
    ) => { segment: (input: string) => Iterable<{ segment: string }> };
  };
  if (typeof IntlWithSegmenter.Segmenter === "function") {
    const segmenter = new IntlWithSegmenter.Segmenter(undefined, { granularity: "grapheme" });
    return Array.from(segmenter.segment(text), (part) => part.segment);
  }
  return Array.from(text);
}

function TypingRole({ lines }: { lines: readonly string[] }) {
  const [lineIndex, setLineIndex] = useState(0);
  const [phase, setPhase] = useState<"pausing" | "deleting" | "typing">("pausing");
  const [graphemeCount, setGraphemeCount] = useState(() => splitGraphemes(lines[0] ?? "").length);

  const currentGraphemes = splitGraphemes(lines[lineIndex] ?? "");
  const visibleText = currentGraphemes.slice(0, graphemeCount).join("");

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion || lines.length <= 1) {
      return;
    }

    let delay = 55;
    if (phase === "pausing") {
      delay = 1400;
    } else if (phase === "deleting") {
      delay = 30;
    }

    const timer = window.setTimeout(() => {
      if (phase === "pausing") {
        setPhase("deleting");
        return;
      }

      if (phase === "deleting") {
        if (graphemeCount > 0) {
          setGraphemeCount((prev) => prev - 1);
          return;
        }
        setLineIndex((prev) => (prev + 1) % lines.length);
        setPhase("typing");
        return;
      }

      if (graphemeCount < currentGraphemes.length) {
        setGraphemeCount((prev) => prev + 1);
      } else {
        setPhase("pausing");
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [currentGraphemes.length, graphemeCount, lines.length, phase]);

  return (
    <span className="inline-flex min-h-5 items-center font-semibold text-blue-600 dark:text-blue-400">
      <span>{visibleText}</span>
      <span
        aria-hidden="true"
        className="ms-0.5 inline-block h-4 w-0.5 animate-pulse bg-blue-600 dark:bg-blue-400"
      />
    </span>
  );
}

export function DeveloperPage() {
  const { t } = useTranslation();
  const { language } = useAppPreferences();
  const [isOverviewExpanded, setIsOverviewExpanded] = useState(false);
  const roleLines = ROLE_LINE_KEYS.map((key) => t(`developer.roleLines.${key}`));

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="grid grid-cols-1 gap-5 md:grid-cols-[auto_minmax(0,1fr)] md:items-stretch md:gap-6">
        <div className="mx-auto w-44 shrink-0 sm:w-56 md:sticky md:top-20 md:mx-0 md:w-64 md:self-start">
          <img
            src={developerAvatar}
            alt={t("developer.avatarAlt")}
            width={560}
            height={720}
            className="aspect-[35/45] w-full rounded-2xl border border-slate-200 object-cover shadow-md dark:border-slate-700"
          />
        </div>

        <div className="flex min-w-0 flex-col">
          <div className="flex flex-col gap-1.5 text-center md:flex-row md:items-start md:justify-between md:gap-2 md:text-start">
            <h1 className="text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl dark:text-slate-100">
              {t("developer.title")}
            </h1>

            <div className="md:text-end">
              <p className="text-base font-semibold text-slate-900 dark:text-slate-100">
                {t("developer.nameValue")}
              </p>
              <p className="mt-0.5 text-sm">
                <TypingRole key={language} lines={roleLines} />
              </p>
            </div>
          </div>

          <div className="mt-4 flex flex-1 flex-col justify-between rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5 sm:p-4 dark:border-slate-800 dark:bg-slate-950/60">
            <div>
              <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {t("developer.overviewTitle")}
                </h2>
                <p className="flex items-start gap-1.5 text-xs font-medium text-slate-600 sm:items-center sm:text-end dark:text-slate-400">
                  <MapPin
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-600 sm:mt-0 dark:text-blue-400"
                    aria-hidden="true"
                  />
                  <span>{t("developer.location")}</span>
                </p>
              </div>
              <div className="mt-2.5 space-y-2.5 text-start text-sm leading-relaxed text-slate-600 sm:text-justify dark:text-slate-300">
                <p>{t("developer.overviewBody")}</p>
                <p>{t("developer.overviewMoreParagraph1")}</p>
                <p>{t("developer.overviewMoreParagraph2")}</p>
              </div>

              {isOverviewExpanded && (
                <div className="mt-3 space-y-4 border-t border-slate-200/80 pt-3 text-sm leading-relaxed text-slate-600 dark:border-slate-800 dark:text-slate-300">
                  <blockquote className="border-s-2 border-blue-500 ps-3">
                    <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                      {t("developer.philosophyLabel")}
                    </p>
                    <p className="mt-0.5 italic text-slate-700 dark:text-slate-200">
                      {t("developer.philosophyQuote")}
                    </p>
                  </blockquote>

                  <div>
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {t("developer.coreIdentityTitle")}
                    </h3>
                    <ul className="mt-1.5 list-disc space-y-1 ps-5 text-start sm:text-justify">
                      {CORE_IDENTITY_ENTRIES.map(({ labelKey, textKey }) => (
                        <li key={labelKey}>
                          <strong className="font-semibold text-slate-800 dark:text-slate-200">
                            {t(`developer.coreIdentity.${labelKey}`)}
                          </strong>{" "}
                          {t(`developer.coreIdentity.${textKey}`)}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {t("developer.beyondCodingTitle")}
                    </h3>
                    <p className="mt-1.5 text-start sm:text-justify">
                      {t("developer.beyondCodingBody")}
                    </p>
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              aria-expanded={isOverviewExpanded}
              onClick={() => setIsOverviewExpanded((prev) => !prev)}
              className="mt-3 inline-flex self-start items-center gap-1.5 rounded-lg text-xs font-semibold text-blue-600 transition-colors hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:text-blue-400 dark:hover:text-blue-300"
            >
              <span>{isOverviewExpanded ? t("developer.showLess") : t("developer.readMore")}</span>
              {isOverviewExpanded ? (
                <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      <div className="mt-5 border-t border-slate-200 pt-5 sm:mt-6 sm:pt-6 dark:border-slate-800">
        <h2 className="mb-3 text-base font-semibold text-slate-900 sm:mb-4 sm:text-lg dark:text-slate-100">
          {t("developer.connectTitle")}
        </h2>
        <div className="grid grid-cols-1 gap-2.5 min-[460px]:grid-cols-2 sm:gap-3 md:grid-cols-3">
          {DEVELOPER_LINKS.map(({ key, href, external }) => (
            <a
              key={key}
              href={href}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
              className="group flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm font-medium text-slate-800 transition-all duration-150 hover:-translate-y-0.5 hover:border-blue-400 hover:bg-white hover:text-blue-600 hover:shadow-sm sm:px-4 sm:py-3.5 sm:text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-100 dark:hover:border-blue-700 dark:hover:bg-slate-800/80 dark:hover:text-blue-400"
            >
              <span className="flex min-w-0 items-center gap-3 sm:gap-3.5">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center transition-transform duration-150 group-hover:scale-105 sm:h-11 sm:w-11">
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
      </div>
    </section>
  );
}
