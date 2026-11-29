import { Download, FileJson, ImageDown, Printer, Upload } from "lucide-react";
import { useRef, useState, type ChangeEvent, type RefObject } from "react";
import { useTranslation } from "react-i18next";
import { useUserData } from "../../hooks/useUserData";
import {
  downloadBackupJson,
  parseBackupFile,
  type BackupParseError,
} from "../../services/backup/backupService";
import { exportDashboardAsPng, triggerPrint } from "../../services/export/exportService";
import type { UserData } from "../../types";

interface ExportBackupCardProps {
  captureRef: RefObject<HTMLDivElement | null>;
}

export function ExportBackupCard({ captureRef }: ExportBackupCardProps) {
  const { t } = useTranslation();
  const { userData, replaceUserData } = useUserData();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [isExportingPng, setIsExportingPng] = useState(false);
  const [pngError, setPngError] = useState<string | null>(null);
  const [pendingRestore, setPendingRestore] = useState<UserData | null>(null);
  const [restoreError, setRestoreError] = useState<BackupParseError | null>(null);
  const [restoreSuccess, setRestoreSuccess] = useState(false);

  const handleExportPng = async () => {
    if (!captureRef.current) {
      return;
    }
    setPngError(null);
    setIsExportingPng(true);
    try {
      await exportDashboardAsPng(captureRef.current);
    } catch {
      setPngError(t("exportBackup.pngError"));
    } finally {
      setIsExportingPng(false);
    }
  };

  const handleFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) {
      return;
    }

    setRestoreError(null);
    setRestoreSuccess(false);
    const result = await parseBackupFile(file);
    if (!result.ok) {
      setPendingRestore(null);
      setRestoreError(result.error);
      return;
    }

    setPendingRestore(result.data);
  };

  const handleConfirmRestore = () => {
    if (!pendingRestore) {
      return;
    }
    replaceUserData(pendingRestore);
    setPendingRestore(null);
    setRestoreError(null);
    setRestoreSuccess(true);
  };

  return (
    <div className="no-print rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
      <div>
        <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
          {t("exportBackup.cardTitle")}
        </h2>
        <p className="mt-1 max-w-2xl text-xs leading-relaxed text-slate-600 dark:text-slate-400">
          {t("exportBackup.cardDescription")}
        </p>
      </div>

      <div className="mt-4 flex flex-wrap gap-2.5">
        <button
          type="button"
          disabled={isExportingPng}
          onClick={() => void handleExportPng()}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-800 transition-colors hover:bg-slate-100 disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
        >
          <ImageDown className="h-4 w-4" aria-hidden="true" />
          <span>
            {isExportingPng ? t("exportBackup.exportingPng") : t("exportBackup.exportPng")}
          </span>
        </button>

        <button
          type="button"
          onClick={triggerPrint}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-800 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
        >
          <Printer className="h-4 w-4" aria-hidden="true" />
          <span>{t("exportBackup.printDashboard")}</span>
        </button>

        <button
          type="button"
          onClick={() => downloadBackupJson(userData)}
          className="inline-flex items-center gap-2 rounded-lg border border-blue-200 bg-blue-50 px-3.5 py-2 text-xs font-medium text-blue-700 transition-colors hover:bg-blue-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-blue-900 dark:bg-blue-950/60 dark:text-blue-300 dark:hover:bg-blue-900/60"
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          <span>{t("exportBackup.exportJson")}</span>
        </button>

        <input
          ref={fileInputRef}
          type="file"
          accept=".json,application/json"
          aria-label={t("exportBackup.restoreJson")}
          onChange={(event) => void handleFileChange(event)}
          className="sr-only"
        />
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-800 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
        >
          <Upload className="h-4 w-4" aria-hidden="true" />
          <span>{t("exportBackup.restoreJson")}</span>
        </button>
      </div>

      {pngError && (
        <p role="alert" className="mt-3 text-xs text-rose-600 dark:text-rose-400">
          {pngError}
        </p>
      )}

      {restoreError && (
        <p role="alert" className="mt-3 text-xs text-rose-600 dark:text-rose-400">
          {t(`exportBackup.errors.${restoreError}`)}
        </p>
      )}

      {restoreSuccess && (
        <p
          role="status"
          className="mt-3 text-xs font-medium text-emerald-700 dark:text-emerald-400"
        >
          {t("exportBackup.restoreSuccess")}
        </p>
      )}

      {pendingRestore && (
        <div
          role="dialog"
          aria-label={t("exportBackup.confirmTitle")}
          className="mt-4 rounded-xl border border-amber-200 bg-amber-50/80 p-4 dark:border-amber-900/70 dark:bg-amber-950/40"
        >
          <div className="flex items-start gap-2.5">
            <FileJson
              className="mt-0.5 h-4 w-4 shrink-0 text-amber-800 dark:text-amber-300"
              aria-hidden="true"
            />
            <div className="min-w-0 flex-1">
              <h3 className="text-sm font-semibold text-amber-950 dark:text-amber-200">
                {t("exportBackup.confirmTitle")}
              </h3>
              <p className="mt-1 text-xs text-amber-900/90 dark:text-amber-200/90">
                {t("exportBackup.confirmDescription")}
              </p>
              <p className="mt-1.5 text-xs font-medium text-amber-950 dark:text-amber-100">
                {t("exportBackup.confirmDetails", {
                  name: pendingRestore.displayName || t("share.anonymousStudent"),
                  catalogCount: pendingRestore.checklistState.filter((item) => item.completed)
                    .length,
                  customCount: pendingRestore.customItems.length,
                })}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleConfirmRestore}
                  className="rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                >
                  {t("exportBackup.confirmButton")}
                </button>
                <button
                  type="button"
                  onClick={() => setPendingRestore(null)}
                  className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  {t("exportBackup.cancelButton")}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
