import { AlertTriangle, Check, Pencil, Trash2 } from "lucide-react";
import { useState, type FormEvent, type MouseEvent } from "react";
import { useTranslation } from "react-i18next";
import { catalogCategories } from "../../data/catalog";
import { useAppPreferences } from "../../hooks/useAppPreferences";
import type { CatalogItem, CustomChecklistItem, Requirement } from "../../types";

interface CatalogRowProps {
  kind: "catalog";
  item: CatalogItem;
  completed: boolean;
  requirementOverride?: Requirement;
  onToggle: (itemId: string) => void;
  onSetRequirementOverride: (itemId: string, override?: Requirement) => void;
}

interface CustomRowProps {
  kind: "custom";
  item: CustomChecklistItem;
  onToggle: (id: string) => void;
  onUpdate: (
    id: string,
    input: { name: string; categoryId: string; requirement: Requirement },
  ) => void;
  onDelete: (id: string) => void;
}

type ChecklistItemRowProps = CatalogRowProps | CustomRowProps;

const REQUIREMENTS: Requirement[] = ["required", "conditional", "optional"];

function cardClass(completed: boolean): string {
  return [
    "print-avoid-break group flex h-full cursor-pointer flex-col justify-between gap-2.5 rounded-xl border p-3.5 transition-colors sm:p-4 print:gap-1.5 print:rounded-lg print:px-3 print:py-2",
    completed
      ? "border-emerald-200/90 bg-emerald-50/40 hover:border-emerald-300 hover:bg-emerald-50/70 dark:border-emerald-800/50 dark:bg-emerald-950/20 dark:hover:border-emerald-700/70 dark:hover:bg-emerald-950/35"
      : "border-slate-200 bg-white shadow-2xs hover:border-blue-300 hover:bg-slate-50/70 dark:border-slate-700/80 dark:bg-slate-900 dark:hover:border-blue-600 dark:hover:bg-slate-800/60",
  ].join(" ");
}

function checkboxButtonClass(checked: boolean): string {
  return [
    "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600",
    checked
      ? "border-emerald-600 bg-emerald-600 text-white dark:border-emerald-500 dark:bg-emerald-500"
      : "border-slate-400 bg-white group-hover:border-blue-500 dark:border-slate-500 dark:bg-slate-950",
  ].join(" ");
}

function handleCardClick(event: MouseEvent<HTMLElement>, onToggle: () => void): void {
  const target = event.target as HTMLElement | null;
  if (target?.closest("button, a, input, select, textarea")) {
    return;
  }
  if (typeof window !== "undefined" && window.getSelection?.()?.toString()) {
    return;
  }
  onToggle();
}

function requirementBadgeClass(requirement: Requirement): string {
  if (requirement === "required") {
    return "border border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-800/80 dark:bg-blue-950/60 dark:text-blue-300";
  }
  if (requirement === "conditional") {
    return "border border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-800/80 dark:bg-amber-950/60 dark:text-amber-300";
  }
  return "border border-slate-200 bg-slate-100 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300";
}

export function ChecklistItemRow(props: ChecklistItemRowProps) {
  const { t } = useTranslation();
  const { language } = useAppPreferences();
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(props.kind === "custom" ? props.item.name : "");
  const [editCategoryId, setEditCategoryId] = useState(
    props.kind === "custom" ? props.item.categoryId : "",
  );
  const [editRequirement, setEditRequirement] = useState<Requirement>(
    props.kind === "custom" ? props.item.requirement : "required",
  );

  if (props.kind === "custom") {
    const { item, onToggle, onUpdate, onDelete } = props;

    const handleSave = (event: FormEvent) => {
      event.preventDefault();
      if (!editName.trim()) {
        return;
      }
      onUpdate(item.id, {
        name: editName.trim(),
        categoryId: editCategoryId,
        requirement: editRequirement,
      });
      setIsEditing(false);
    };

    if (isEditing) {
      return (
        <li className="print-avoid-break h-full rounded-xl border border-blue-300 bg-white p-3.5 sm:p-4 dark:border-blue-800 dark:bg-slate-900">
          <form onSubmit={handleSave} className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <input
              type="text"
              value={editName}
              onChange={(event) => setEditName(event.target.value)}
              aria-label={t("checklist.customForm.nameLabel")}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm sm:col-span-2 dark:border-slate-700 dark:bg-slate-800"
            />
            <select
              value={editCategoryId}
              onChange={(event) => setEditCategoryId(event.target.value)}
              aria-label={t("checklist.customForm.categoryLabel")}
              className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm dark:border-slate-700 dark:bg-slate-800"
            >
              {catalogCategories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name[language]}
                </option>
              ))}
            </select>
            <select
              value={editRequirement}
              onChange={(event) => setEditRequirement(event.target.value as Requirement)}
              aria-label={t("checklist.customForm.requirementLabel")}
              className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm dark:border-slate-700 dark:bg-slate-800"
            >
              {REQUIREMENTS.map((req) => (
                <option key={req} value={req}>
                  {t(`checklist.requirements.${req}`)}
                </option>
              ))}
            </select>
            <div className="flex flex-wrap items-center justify-end gap-2 sm:col-span-2">
              <button
                type="submit"
                className="rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                {t("checklist.actions.saveChanges")}
              </button>
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                {t("checklist.actions.cancel")}
              </button>
            </div>
          </form>
        </li>
      );
    }

    return (
      <li
        onClick={(event) => handleCardClick(event, () => onToggle(item.id))}
        className={cardClass(item.completed)}
      >
        <div className="flex min-w-0 items-start gap-2.5">
          <button
            type="button"
            role="checkbox"
            aria-checked={item.completed}
            aria-label={
              item.completed
                ? t("checklist.actions.markIncomplete", { name: item.name })
                : t("checklist.actions.markComplete", { name: item.name })
            }
            onClick={() => onToggle(item.id)}
            className={checkboxButtonClass(item.completed)}
          >
            {item.completed && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
          </button>

          <p
            className={[
              "min-w-0 flex-1 text-sm font-medium leading-snug",
              item.completed
                ? "text-slate-600 line-through decoration-emerald-600/50 decoration-1 dark:text-slate-300 dark:decoration-emerald-400/50"
                : "text-slate-900 dark:text-slate-50",
            ].join(" ")}
          >
            {item.name}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 ps-7">
          <div className="flex flex-wrap items-center gap-1.5 text-xs">
            <span className="rounded-md border border-violet-200 bg-violet-50 px-2 py-0.5 font-medium text-violet-700 dark:border-violet-800/80 dark:bg-violet-950/60 dark:text-violet-300">
              {t("checklist.badges.custom")}
            </span>
            <span
              className={`rounded-md px-2 py-0.5 font-medium ${requirementBadgeClass(item.requirement)}`}
            >
              {t(`checklist.requirements.${item.requirement}`)}
            </span>
          </div>

          <div className="no-print ms-auto flex shrink-0 items-center gap-1">
            <button
              type="button"
              aria-label={t("checklist.actions.editItem", { name: item.name })}
              onClick={() => {
                setEditName(item.name);
                setEditCategoryId(item.categoryId);
                setEditRequirement(item.requirement);
                setIsEditing(true);
              }}
              className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
            >
              <Pencil className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label={t("checklist.actions.deleteItem", { name: item.name })}
              onClick={() => onDelete(item.id)}
              className="rounded-lg p-1.5 text-slate-500 hover:bg-rose-50 hover:text-rose-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:text-slate-400 dark:hover:bg-rose-950/50 dark:hover:text-rose-400"
            >
              <Trash2 className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </li>
    );
  }

  const { item, completed, requirementOverride, onToggle, onSetRequirementOverride } = props;
  const effectiveRequirement = requirementOverride ?? item.requirement;
  const localizedName = item.name[language];
  const localizedQuantity = item.quantity?.[language] ?? item.quantity?.en;
  const localizedNote = item.note?.[language] ?? item.note?.en;
  const unresolvedMarkers = item.source.originalMarkers.filter(
    (marker) => marker !== "✅" && marker !== "⬅️" && marker !== "⬅" && marker !== "SA",
  );

  return (
    <li
      onClick={(event) => handleCardClick(event, () => onToggle(item.id))}
      className={cardClass(completed)}
    >
      <div className="flex min-w-0 items-start gap-2.5">
        <button
          type="button"
          role="checkbox"
          aria-checked={completed}
          aria-label={
            completed
              ? t("checklist.actions.markIncomplete", { name: localizedName })
              : t("checklist.actions.markComplete", { name: localizedName })
          }
          onClick={() => onToggle(item.id)}
          className={checkboxButtonClass(completed)}
        >
          {completed && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
        </button>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
            <p
              className={[
                "text-sm font-medium leading-snug",
                completed
                  ? "text-slate-600 line-through decoration-emerald-600/50 decoration-1 dark:text-slate-300 dark:decoration-emerald-400/50"
                  : "text-slate-900 dark:text-slate-50",
              ].join(" ")}
            >
              {localizedName}
            </p>
            {localizedQuantity && (
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                ({localizedQuantity})
              </span>
            )}
          </div>

          {localizedNote && (
            <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300/90 print:mt-0.5">
              {localizedNote}
            </p>
          )}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 ps-7">
        <div className="flex flex-wrap items-center gap-1.5 text-xs print:gap-1">
          <span
            className={`rounded-md px-2 py-0.5 font-medium ${requirementBadgeClass(effectiveRequirement)}`}
          >
            {t(`checklist.requirements.${effectiveRequirement}`)}
          </span>

          {item.purchaseLocation === "saudi-arabia" && (
            <span className="rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-medium text-emerald-700 dark:border-emerald-800/80 dark:bg-emerald-950/60 dark:text-emerald-300">
              {t("checklist.badges.sa")}
            </span>
          )}

          {item.source.verificationStatus === "needs-review" && (
            <span className="inline-flex items-center gap-1 rounded-md border border-amber-200 bg-amber-50 px-2 py-0.5 font-medium text-amber-800 dark:border-amber-800/80 dark:bg-amber-950/60 dark:text-amber-300">
              <AlertTriangle className="h-3 w-3 shrink-0" aria-hidden="true" />
              <span>{t("checklist.badges.needsReview")}</span>
            </span>
          )}

          {unresolvedMarkers.length > 0 && (
            <span className="rounded-md border border-slate-200 bg-slate-100 px-2 py-0.5 text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
              {t("checklist.badges.markers", { markers: unresolvedMarkers.join(" ") })}
            </span>
          )}
        </div>

        {item.requirement === "conditional" && (
          <div className="no-print ms-auto flex shrink-0 items-center">
            {requirementOverride === "required" ? (
              <button
                type="button"
                onClick={() => onSetRequirementOverride(item.id, undefined)}
                className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium whitespace-nowrap text-slate-700 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                {t("checklist.actions.excludeConditional")}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onSetRequirementOverride(item.id, "required")}
                className="rounded-lg border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs font-medium whitespace-nowrap text-blue-700 hover:bg-blue-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-blue-900 dark:bg-blue-950/60 dark:text-blue-300 dark:hover:bg-blue-900/60"
              >
                {t("checklist.actions.includeConditional")}
              </button>
            )}
          </div>
        )}
      </div>
    </li>
  );
}
