import { ArrowRight } from "lucide-react";
import { useRef } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";
import { ExportBackupCard } from "../components/dashboard/ExportBackupCard";
import { ShareSummaryCard } from "../components/dashboard/ShareSummaryCard";
import { DisplayNameForm } from "../components/forms/DisplayNameForm";
import { catalogCategories, catalogItems } from "../data/catalog";
import { useAppPreferences } from "../hooks/useAppPreferences";
import { useUserData } from "../hooks/useUserData";
import { calculateCategoryProgress, calculateProgress } from "../utils/progress";

export function DashboardPage() {
  const { t } = useTranslation();
  const { language } = useAppPreferences();
  const { userData } = useUserData();
  const dashboardCaptureRef = useRef<HTMLDivElement>(null);

  const overall = calculateProgress(catalogItems, userData.checklistState, userData.customItems);
  const byCategory = calculateCategoryProgress(
    catalogCategories,
    catalogItems,
    userData.checklistState,
    userData.customItems,
  );

  const overallLabel =
    overall.percentage === null ? t("dashboard.notApplicable") : `${overall.percentage}%`;

  return (
    <section className="space-y-6">
      <div ref={dashboardCaptureRef} className="space-y-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <DisplayNameForm />

          <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                {t("dashboard.overallProgress")}
              </span>
              <span className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
                {overallLabel}
              </span>
            </div>

            <div
              role="progressbar"
              aria-label={t("dashboard.overallProgress")}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={overall.percentage ?? 0}
              className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800"
            >
              <div
                className="h-full rounded-full bg-emerald-600 transition-all dark:bg-emerald-500"
                style={{ width: `${overall.percentage ?? 0}%` }}
              />
            </div>

            <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-400">
              <span>
                {t("dashboard.completedCount", {
                  completed: overall.completed,
                  total: overall.total,
                })}
              </span>
              <span>{t("dashboard.remainingCount", { count: overall.remaining })}</span>
            </div>
          </div>

          <div className="no-print mt-5">
            <Link
              to="/checklist"
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              <span>{t("dashboard.openChecklist")}</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="space-y-3">
          <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            {t("dashboard.categorySummaryTitle")}
          </h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {byCategory.map((stats) => {
              const category = catalogCategories.find((c) => c.id === stats.categoryId);
              if (!category) {
                return null;
              }
              const percentLabel =
                stats.percentage === null ? t("dashboard.notApplicable") : `${stats.percentage}%`;

              return (
                <Link
                  key={category.id}
                  to={`/checklist?category=${category.id}`}
                  className="print-avoid-break rounded-xl border border-slate-200 bg-white p-4 transition-colors hover:border-blue-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-700"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {category.name[language]}
                    </h3>
                    <span className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                      {percentLabel}
                    </span>
                  </div>
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                    <div
                      className="h-full rounded-full bg-emerald-600 dark:bg-emerald-500"
                      style={{ width: `${stats.percentage ?? 0}%` }}
                    />
                  </div>
                  <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-400">
                    <span>
                      {t("dashboard.completedCount", {
                        completed: stats.completed,
                        total: stats.total,
                      })}
                    </span>
                    <span>{t("dashboard.remainingCount", { count: stats.remaining })}</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      <ExportBackupCard captureRef={dashboardCaptureRef} />

      <ShareSummaryCard />
    </section>
  );
}
