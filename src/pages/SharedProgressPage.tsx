import { AlertCircle } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link, useLocation, useParams } from "react-router";
import { catalogCategories } from "../data/catalog";
import { useAppPreferences } from "../hooks/useAppPreferences";
import { decodeShareToken } from "../services/sharing/sharePayload";

export function SharedProgressPage() {
  const { t } = useTranslation();
  const { language } = useAppPreferences();
  const { token: paramToken } = useParams();
  const { hash } = useLocation();

  const hashToken = hash.startsWith("#") ? hash.slice(1) : hash;
  const rawToken = hashToken.length > 0 ? hashToken : (paramToken ?? "");
  const decoded = decodeShareToken(rawToken);

  if (!decoded.ok) {
    return (
      <section className="rounded-2xl border border-rose-200 bg-white p-4 shadow-xs sm:p-6 dark:border-rose-900/60 dark:bg-slate-900">
        <div className="flex items-start gap-3">
          <AlertCircle
            className="mt-0.5 h-5 w-5 shrink-0 text-rose-600 dark:text-rose-400"
            aria-hidden="true"
          />
          <div>
            <h1 className="text-lg font-semibold text-slate-900 sm:text-xl dark:text-slate-100">
              {t("share.errorTitle")}
            </h1>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
              {t("share.errorBody")}
            </p>
          </div>
        </div>

        <div className="mt-5">
          <Link
            to="/"
            className="inline-flex w-full items-center justify-center rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700 sm:w-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            {t("share.startOwn")}
          </Link>
        </div>
      </section>
    );
  }

  const snapshot = decoded.data;
  const studentName = snapshot.name.trim() || t("share.anonymousStudent");
  const overallPercent =
    snapshot.overall.percentage === null
      ? t("dashboard.notApplicable")
      : `${snapshot.overall.percentage}%`;
  const overallRemaining = snapshot.overall.total - snapshot.overall.completed;
  const formattedDate = new Date(snapshot.createdAt).toLocaleString(language);

  return (
    <section className="space-y-4 sm:space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300">
            {t("share.snapshotBadge")}
          </span>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            {t("share.snapshotCreatedAt", { date: formattedDate })}
          </span>
        </div>

        <h1 className="mt-3 text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl dark:text-slate-100">
          {studentName} — {t("share.title")}
        </h1>
        <p className="mt-1.5 max-w-2xl text-sm text-slate-600 dark:text-slate-300">
          {t("share.subtitle")}
        </p>

        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3.5 sm:mt-6 sm:p-4 dark:border-slate-800 dark:bg-slate-950/60">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
              {t("dashboard.overallProgress")}
            </span>
            <span className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
              {overallPercent}
            </span>
          </div>
          <div
            role="progressbar"
            aria-label={t("dashboard.overallProgress")}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={snapshot.overall.percentage ?? 0}
            className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800"
          >
            <div
              className="h-full rounded-full bg-emerald-600 dark:bg-emerald-500"
              style={{ width: `${snapshot.overall.percentage ?? 0}%` }}
            />
          </div>
          <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-400">
            <span>
              {t("dashboard.completedCount", {
                completed: snapshot.overall.completed,
                total: snapshot.overall.total,
              })}
            </span>
            <span>{t("dashboard.remainingCount", { count: overallRemaining })}</span>
          </div>
        </div>

        <div className="mt-4 sm:mt-5">
          <Link
            to="/"
            className="inline-flex w-full items-center justify-center rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700 sm:w-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            {t("share.startOwn")}
          </Link>
        </div>
      </div>

      <div className="space-y-3">
        <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
          {t("share.categoryBreakdown")}
        </h2>
        <div className="grid grid-cols-1 gap-2.5 min-[480px]:grid-cols-2 sm:gap-3 lg:grid-cols-3">
          {snapshot.categories.map((catStat) => {
            const category = catalogCategories.find((c) => c.id === catStat.id);
            const title = category ? category.name[language] : catStat.id;
            const percentLabel =
              catStat.percentage === null ? t("dashboard.notApplicable") : `${catStat.percentage}%`;
            const remaining = catStat.total - catStat.completed;

            return (
              <div
                key={catStat.id}
                className="flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-white p-3.5 sm:p-4 dark:border-slate-800 dark:bg-slate-900"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="min-w-0 text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {title}
                    </h3>
                    <span className="shrink-0 text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                      {percentLabel}
                    </span>
                  </div>
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                    <div
                      className="h-full rounded-full bg-emerald-600 dark:bg-emerald-500"
                      style={{ width: `${catStat.percentage ?? 0}%` }}
                    />
                  </div>
                </div>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-0.5 text-xs text-slate-600 dark:text-slate-400">
                  <span>
                    {t("dashboard.completedCount", {
                      completed: catStat.completed,
                      total: catStat.total,
                    })}
                  </span>
                  <span>{t("dashboard.remainingCount", { count: remaining })}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
