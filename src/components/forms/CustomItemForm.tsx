import { Plus } from "lucide-react";
import { useState, type FormEvent } from "react";
import { useTranslation } from "react-i18next";
import { catalogCategories } from "../../data/catalog";
import { useAppPreferences } from "../../hooks/useAppPreferences";
import type { Requirement } from "../../types";

interface CustomItemFormProps {
  defaultCategoryId?: string;
  onAdd: (input: { name: string; categoryId: string; requirement: Requirement }) => void;
}

const REQUIREMENTS: Requirement[] = ["required", "conditional", "optional"];

export function CustomItemForm({ defaultCategoryId, onAdd }: CustomItemFormProps) {
  const { t } = useTranslation();
  const { language } = useAppPreferences();
  const [name, setName] = useState("");
  const [categoryId, setCategoryId] = useState(
    defaultCategoryId && defaultCategoryId !== "all"
      ? defaultCategoryId
      : (catalogCategories[0]?.id ?? "essentials"),
  );
  const [requirement, setRequirement] = useState<Requirement>("required");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setError(t("checklist.customForm.nameRequired"));
      return;
    }

    onAdd({ name: trimmed, categoryId, requirement });
    setName("");
    setError(null);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="no-print rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-slate-900"
    >
      <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
        {t("checklist.customForm.heading")}
      </h2>

      <div className="mt-3 grid grid-cols-1 gap-3 sm:mt-4 sm:grid-cols-2 xl:grid-cols-12">
        <div className="sm:col-span-2 xl:col-span-5">
          <label
            htmlFor="custom-item-name"
            className="block text-xs font-medium text-slate-700 dark:text-slate-300"
          >
            {t("checklist.customForm.nameLabel")}
          </label>
          <input
            id="custom-item-name"
            type="text"
            value={name}
            onChange={(event) => {
              setName(event.target.value);
              if (error) {
                setError(null);
              }
            }}
            placeholder={t("checklist.customForm.namePlaceholder")}
            className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          />
        </div>

        <div className="xl:col-span-3">
          <label
            htmlFor="custom-item-category"
            className="block text-xs font-medium text-slate-700 dark:text-slate-300"
          >
            {t("checklist.customForm.categoryLabel")}
          </label>
          <select
            id="custom-item-category"
            value={categoryId}
            onChange={(event) => setCategoryId(event.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          >
            {catalogCategories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name[language]}
              </option>
            ))}
          </select>
        </div>

        <div className="xl:col-span-2">
          <label
            htmlFor="custom-item-requirement"
            className="block text-xs font-medium text-slate-700 dark:text-slate-300"
          >
            {t("checklist.customForm.requirementLabel")}
          </label>
          <select
            id="custom-item-requirement"
            value={requirement}
            onChange={(event) => setRequirement(event.target.value as Requirement)}
            className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          >
            {REQUIREMENTS.map((req) => (
              <option key={req} value={req}>
                {t(`checklist.requirements.${req}`)}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-end sm:col-span-2 xl:col-span-2">
          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-blue-600 px-3 py-2 text-sm font-medium whitespace-nowrap text-white transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            <Plus className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t("checklist.customForm.submit")}</span>
          </button>
        </div>
      </div>

      {error && (
        <p role="alert" className="mt-2 text-xs text-rose-600 dark:text-rose-400">
          {error}
        </p>
      )}
    </form>
  );
}
