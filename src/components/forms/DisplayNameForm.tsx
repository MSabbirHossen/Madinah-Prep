import { Pencil } from "lucide-react";
import { useState, type FormEvent } from "react";
import { useTranslation } from "react-i18next";
import { useUserData } from "../../hooks/useUserData";

interface DisplayNameFormProps {
  mode?: "dashboard" | "settings";
}

export function DisplayNameForm({ mode = "dashboard" }: DisplayNameFormProps) {
  const { t } = useTranslation();
  const { userData, setDisplayName } = useUserData();
  const hasSavedName = userData.displayName.trim().length > 0;
  const [isEditing, setIsEditing] = useState(() => mode === "dashboard" && !hasSavedName);
  const [draftName, setDraftName] = useState(userData.displayName);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    setDisplayName(draftName);
    if (draftName.trim().length > 0 || mode === "settings") {
      setIsEditing(false);
    }
  };

  const handleStartEdit = () => {
    setDraftName(userData.displayName);
    setIsEditing(true);
  };

  if (mode === "settings" && !isEditing) {
    return (
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            {t("onboarding.nameLabel")}
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            {hasSavedName ? userData.displayName : t("onboarding.anonymousGreeting")}
          </p>
        </div>

        <button
          type="button"
          onClick={handleStartEdit}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
        >
          <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{t("onboarding.editName")}</span>
        </button>
      </div>
    );
  }

  if (mode === "dashboard" && !isEditing && hasSavedName) {
    return (
      <div>
        <h1 className="text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl dark:text-slate-100">
          {t("onboarding.greeting", { name: userData.displayName })}
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{t("dashboard.subtitle")}</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div>
        {mode === "settings" ? (
          <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            {t("onboarding.editName")}
          </h2>
        ) : (
          <>
            <h1 className="text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl dark:text-slate-100">
              {t("onboarding.welcomeTitle")}
            </h1>
            <p className="mt-1 max-w-2xl text-sm text-slate-600 dark:text-slate-300">
              {t("onboarding.welcomeSubtitle")}
            </p>
          </>
        )}
      </div>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-2.5 sm:flex-row sm:items-end sm:gap-3"
      >
        <div className="w-full sm:min-w-0 sm:flex-1 sm:max-w-sm">
          <label
            htmlFor="display-name-input"
            className="block text-sm font-medium text-slate-700 dark:text-slate-300"
          >
            {t("onboarding.nameLabel")}
          </label>
          <input
            id="display-name-input"
            type="text"
            value={draftName}
            onChange={(event) => setDraftName(event.target.value)}
            placeholder={t("onboarding.namePlaceholder")}
            className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="submit"
            className="w-full rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700 sm:w-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            {t("onboarding.saveName")}
          </button>
          {(hasSavedName || mode === "settings") && (
            <button
              type="button"
              onClick={() => setIsEditing(false)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 sm:w-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              {t("onboarding.cancel")}
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
