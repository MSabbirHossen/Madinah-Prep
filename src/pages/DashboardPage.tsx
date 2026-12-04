import { ArrowRight, ImageDown, Printer } from "lucide-react";
import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";
import { ShareSummaryCard } from "../components/dashboard/ShareSummaryCard";
import { DisplayNameForm } from "../components/forms/DisplayNameForm";
import { catalogCategories, catalogItems } from "../data/catalog";
import { useAppPreferences } from "../hooks/useAppPreferences";
import { useUserData } from "../hooks/useUserData";
import { exportDashboardAsPng, triggerPrint } from "../services/export/exportService";
import { calculateCategoryProgress, calculateProgress } from "../utils/progress";

export function DashboardPage() {
  const { t } = useTranslation();
  const { language } = useAppPreferences();
  const { userData } = useUserData();
  const dashboardCaptureRef = useRef<HTMLDivElement>(null);
  const [isExportingPng, setIsExportingPng] = useState(false);
  const [pngError, setPngError] = useState<string | null>(null);

  const overall = calculateProgress(catalogItems, userData.checklistState, userData.customItems);
  const byCategory = calculateCategoryProgress(
    catalogCategories,
    catalogItems,
    userData.checklistState,
    userData.customItems,
  );

  const overallLabel =
    overall.percentage === null ? t("dashboard.notApplicable") : `${overall.percentage}%`;

  const handleExportPng = async () => {
    if (!dashboardCaptureRef.current) {
      return;
    }
    setPngError(null);
    setIsExportingPng(true);
    try {
      await exportDashboardAsPng(dashboardCaptureRef.current);
    } catch {
      setPngError(t("exportBackup.pngError"));
    } finally {
      setIsExportingPng(false);
    }
  };

  return (
    <section
      ref={dashboardCaptureRef}
      className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:items-start"
    >
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 lg:col-start-1 lg:row-start-1 dark:border-slate-800 dark:bg-slate-900">
        <DisplayNameForm />

        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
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
            className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800"
          >
            <div
              className="h-full rounded-full bg-emerald-600 transition-all dark:bg-emerald-500"
              style={{ width: `${overall.percentage ?? 0}%` }}
            />
          </div>

          <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2 text-xs tabular-nums text-slate-600 dark:text-slate-400">
            <span>
              {t("dashboard.completedCount", {
                completed: overall.completed,
                total: overall.total,
              })}
            </span>
            <span>{t("dashboard.remainingCount", { count: overall.remaining })}</span>
          </div>
        </div>

        <div className="no-print mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
          <Link
            to="/checklist"
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-3 py-2 text-center text-sm font-medium whitespace-nowrap text-white transition-colors hover:bg-blue-700 lg:col-span-2 xl:col-span-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            <span>{t("dashboard.openChecklist")}</span>
            <ArrowRight className="h-4 w-4 shrink-0 rtl:rotate-180" aria-hidden="true" />
          </Link>

          <button
            type="button"
            disabled={isExportingPng}
            onClick={() => void handleExportPng()}
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-2 text-center text-sm font-medium whitespace-nowrap text-slate-800 transition-colors hover:bg-slate-100 disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
          >
            <ImageDown className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              {isExportingPng ? t("exportBackup.exportingPng") : t("exportBackup.exportPng")}
            </span>
          </button>

          <button
            type="button"
            onClick={triggerPrint}
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-2 text-center text-sm font-medium whitespace-nowrap text-slate-800 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
          >
            <Printer className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t("exportBackup.printDashboard")}</span>
          </button>
        </div>

        {pngError && (
          <p role="alert" className="no-print mt-3 text-xs text-rose-600 dark:text-rose-400">
            {pngError}
          </p>
        )}
      </div>

      <div className="space-y-2.5 lg:col-start-2 lg:row-span-2 lg:row-start-1">
        <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
          {t("dashboard.categorySummaryTitle")}
        </h2>
        <div className="grid grid-cols-1 gap-2.5 min-[480px]:grid-cols-2 print:grid-cols-3 print:gap-2">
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
                className="print-avoid-break flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-white p-3.5 transition-colors hover:border-blue-300 hover:bg-slate-50/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-700 dark:hover:bg-slate-800/40"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="min-w-0 text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {category.name[language]}
                    </h3>
                    <span className="shrink-0 text-sm font-semibold tabular-nums text-emerald-700 dark:text-emerald-400">
                      {percentLabel}
                    </span>
                  </div>
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                    <div
                      className="h-full rounded-full bg-emerald-600 dark:bg-emerald-500"
                      style={{ width: `${stats.percentage ?? 0}%` }}
                    />
                  </div>
                </div>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-0.5 text-xs tabular-nums text-slate-600 dark:text-slate-400">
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

      <div className="no-print lg:col-start-1 lg:row-start-2">
        <ShareSummaryCard />
      </div>
    </section>
  );
}
