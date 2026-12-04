import { Info, ShieldAlert } from "lucide-react";
import { useTranslation } from "react-i18next";

interface ChecklistDisclaimersProps {
  showMedical: boolean;
  showBaggage: boolean;
}

export function ChecklistDisclaimers({ showMedical, showBaggage }: ChecklistDisclaimersProps) {
  const { t } = useTranslation();

  if (!showMedical && !showBaggage) {
    return null;
  }

  const gridClass =
    showMedical && showBaggage
      ? "grid grid-cols-1 gap-3 md:grid-cols-2 print:grid-cols-2 print:gap-2"
      : "space-y-3 print:space-y-2";

  return (
    <div className={gridClass}>
      {showMedical && (
        <div
          role="note"
          className="flex h-full items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950 dark:border-amber-700/60 dark:bg-amber-950/30 dark:text-slate-100 print:p-3"
        >
          <ShieldAlert
            className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400"
            aria-hidden="true"
          />
          <div>
            <h3 className="font-semibold text-amber-950 dark:text-amber-200">
              {t("checklist.disclaimers.medicalTitle")}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-amber-900 dark:text-slate-200">
              {t("checklist.disclaimers.medicalBody")}
            </p>
          </div>
        </div>
      )}

      {showBaggage && (
        <div
          role="note"
          className="flex h-full items-start gap-3 rounded-xl border border-slate-200 bg-slate-100/80 p-4 text-sm text-slate-800 dark:border-slate-700/80 dark:bg-slate-900 dark:text-slate-100 print:p-3"
        >
          <Info
            className="mt-0.5 h-5 w-5 shrink-0 text-blue-600 dark:text-blue-400"
            aria-hidden="true"
          />
          <div>
            <h3 className="font-semibold">{t("checklist.disclaimers.baggageTitle")}</h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              {t("checklist.disclaimers.baggageBody")}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
