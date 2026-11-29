import { useTranslation } from "react-i18next";

export function ChecklistPage() {
  const { t } = useTranslation();

  return (
    <section className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
          {t("checklist.title")}
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{t("checklist.subtitle")}</p>
      </div>

      <div className="rounded-2xl border border-dashed border-slate-300 bg-white/70 p-6 text-start dark:border-slate-700 dark:bg-slate-900/50">
        <h2 className="text-base font-medium text-slate-900 dark:text-slate-100">
          {t("checklist.emptyTitle")}
        </h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          {t("checklist.emptyDescription")}
        </p>
      </div>
    </section>
  );
}
