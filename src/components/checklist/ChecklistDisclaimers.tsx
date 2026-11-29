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

  return (
    <div className="space-y-3">
      {showMedical && (
        <div
          role="note"
          className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50/80 p-4 text-sm text-amber-950 dark:border-amber-900/70 dark:bg-amber-950/40 dark:text-amber-200"
        >
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <div>
            <h3 className="font-semibold">{t("checklist.disclaimers.medicalTitle")}</h3>
            <p className="mt-1 text-xs leading-relaxed opacity-90">
              {t("checklist.disclaimers.medicalBody")}
            </p>
          </div>
        </div>
      )}

      {showBaggage && (
        <div
          role="note"
          className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-100/80 p-4 text-sm text-slate-800 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
        >
          <Info
            className="mt-0.5 h-5 w-5 shrink-0 text-blue-600 dark:text-blue-400"
            aria-hidden="true"
          />
          <div>
            <h3 className="font-semibold">{t("checklist.disclaimers.baggageTitle")}</h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {t("checklist.disclaimers.baggageBody")}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
