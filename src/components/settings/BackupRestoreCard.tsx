import { Download, FileJson, RotateCcw, Upload } from "lucide-react";
import { useRef, useState, type ChangeEvent } from "react";
import { useTranslation } from "react-i18next";
import { useUserData } from "../../hooks/useUserData";
import {
  downloadBackupJson,
  parseBackupFile,
  type BackupParseError,
} from "../../services/backup/backupService";
import type { UserData } from "../../types";

export function BackupRestoreCard() {
  const { t } = useTranslation();
  const { userData, replaceUserData, resetProgress } = useUserData();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [pendingRestore, setPendingRestore] = useState<UserData | null>(null);
  const [restoreError, setRestoreError] = useState<BackupParseError | null>(null);
  const [restoreSuccess, setRestoreSuccess] = useState(false);
  const [isResetConfirmOpen, setIsResetConfirmOpen] = useState(false);
  const [resetSuccess, setResetSuccess] = useState(false);

  const completedCatalogCount = userData.checklistState.filter((item) => item.completed).length;
  const completedCustomCount = userData.customItems.filter((item) => item.completed).length;
  const totalCompletedCount = completedCatalogCount + completedCustomCount;

  const handleFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) {
      return;
    }

    setRestoreError(null);
    setRestoreSuccess(false);
    setResetSuccess(false);
    setIsResetConfirmOpen(false);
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
    setResetSuccess(false);
  };

  const handleOpenResetConfirm = () => {
    setPendingRestore(null);
    setRestoreError(null);
    setRestoreSuccess(false);
    setResetSuccess(false);
    setIsResetConfirmOpen(true);
  };

  const handleConfirmReset = () => {
    resetProgress();
    setIsResetConfirmOpen(false);
    setResetSuccess(true);
  };

  return (
    <div className="no-print rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-slate-900">
      <div>
        <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
          {t("settings.backupTitle")}
        </h2>
        <p className="mt-1 max-w-2xl text-xs leading-relaxed text-slate-600 dark:text-slate-400">
          {t("settings.backupDescription")}
        </p>
      </div>

      <div className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
        <button
          type="button"
          onClick={() => downloadBackupJson(userData)}
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-blue-200 bg-blue-50 px-3.5 py-2 text-xs font-medium whitespace-nowrap text-blue-700 transition-colors hover:bg-blue-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-blue-900 dark:bg-blue-950/60 dark:text-blue-300 dark:hover:bg-blue-900/60"
        >
          <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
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
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium whitespace-nowrap text-slate-800 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
        >
          <Upload className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{t("exportBackup.restoreJson")}</span>
        </button>

        <button
          type="button"
          disabled={totalCompletedCount === 0}
          onClick={handleOpenResetConfirm}
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-medium whitespace-nowrap text-rose-700 transition-colors hover:bg-rose-100 disabled:cursor-not-allowed disabled:opacity-50 sm:col-span-2 lg:col-span-1 xl:col-span-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600 dark:border-rose-800/70 dark:bg-rose-950/35 dark:text-rose-300 dark:hover:bg-rose-950/60"
        >
          <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{t("exportBackup.resetProgress")}</span>
        </button>
      </div>

      {restoreError && (
        <p role="alert" className="mt-3 text-xs text-rose-600 dark:text-rose-400">
          {t(`exportBackup.errors.${restoreError}`)}
        </p>
      )}

      {(restoreSuccess || resetSuccess) && (
        <p
          role="status"
          className="mt-3 text-xs font-medium text-emerald-700 dark:text-emerald-400"
        >
          {resetSuccess ? t("exportBackup.resetSuccess") : t("exportBackup.restoreSuccess")}
        </p>
      )}

      {isResetConfirmOpen && (
        <div
          role="dialog"
          aria-label={t("exportBackup.resetConfirmTitle")}
          className="mt-4 rounded-xl border border-rose-200 bg-rose-50 p-4 dark:border-rose-800/70 dark:bg-rose-950/35"
        >
          <div className="flex items-start gap-2.5">
            <RotateCcw
              className="mt-0.5 h-4 w-4 shrink-0 text-rose-700 dark:text-rose-400"
              aria-hidden="true"
            />
            <div className="min-w-0 flex-1">
              <h3 className="text-sm font-semibold text-rose-950 dark:text-rose-200">
                {t("exportBackup.resetConfirmTitle")}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-rose-900 dark:text-slate-200">
                {t("exportBackup.resetConfirmDescription")}
              </p>
              <p className="mt-1.5 text-xs font-medium tabular-nums text-rose-950 dark:text-rose-100">
                {t("exportBackup.resetConfirmDetails", { count: totalCompletedCount })}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleConfirmReset}
                  className="rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-rose-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600"
                >
                  {t("exportBackup.resetConfirmButton")}
                </button>
                <button
                  type="button"
                  onClick={() => setIsResetConfirmOpen(false)}
                  className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  {t("exportBackup.cancelButton")}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {pendingRestore && (
        <div
          role="dialog"
          aria-label={t("exportBackup.confirmTitle")}
          className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4 dark:border-amber-700/60 dark:bg-amber-950/35"
        >
          <div className="flex items-start gap-2.5">
            <FileJson
              className="mt-0.5 h-4 w-4 shrink-0 text-amber-700 dark:text-amber-400"
              aria-hidden="true"
            />
            <div className="min-w-0 flex-1">
              <h3 className="text-sm font-semibold text-amber-950 dark:text-amber-200">
                {t("exportBackup.confirmTitle")}
              </h3>
              <p className="mt-1 text-xs text-amber-900 dark:text-slate-200">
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
