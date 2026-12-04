import { Printer, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { useSearchParams } from "react-router";
import { ChecklistDisclaimers } from "../components/checklist/ChecklistDisclaimers";
import { ChecklistItemRow } from "../components/checklist/ChecklistItemRow";
import { CustomItemForm } from "../components/forms/CustomItemForm";
import { catalogCategories, catalogItems } from "../data/catalog";
import { useAppPreferences } from "../hooks/useAppPreferences";
import { useUserData } from "../hooks/useUserData";
import { triggerPrint } from "../services/export/exportService";
import type { PurchaseLocation, Requirement } from "../types";
import {
  calculateCategoryProgress,
  calculateProgress,
  getEffectiveCatalogRequirement,
} from "../utils/progress";

type StatusFilter = "all" | "remaining" | "completed";

export function ChecklistPage() {
  const { t } = useTranslation();
  const { language } = useAppPreferences();
  const {
    userData,
    toggleCatalogItem,
    setCatalogItemRequirementOverride,
    addCustomItem,
    updateCustomItem,
    toggleCustomItem,
    deleteCustomItem,
  } = useUserData();

  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get("category") ?? "all";
  const [selectedCategory, setSelectedCategory] = useState<string>(
    catalogCategories.some((c) => c.id === initialCategory) ? initialCategory : "all",
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [requirementFilter, setRequirementFilter] = useState<Requirement | "all">("all");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [locationFilter, setLocationFilter] = useState<PurchaseLocation | "all">("all");

  const stateById = useMemo(
    () => new Map(userData.checklistState.map((entry) => [entry.itemId, entry])),
    [userData.checklistState],
  );

  const overallStats = useMemo(
    () => calculateProgress(catalogItems, userData.checklistState, userData.customItems),
    [userData.checklistState, userData.customItems],
  );

  const categoryStats = useMemo(
    () =>
      new Map(
        calculateCategoryProgress(
          catalogCategories,
          catalogItems,
          userData.checklistState,
          userData.customItems,
        ).map((stats) => [stats.categoryId, stats]),
      ),
    [userData.checklistState, userData.customItems],
  );

  const handleCategoryChange = (categoryId: string) => {
    setSelectedCategory(categoryId);
    if (categoryId === "all") {
      setSearchParams({});
    } else {
      setSearchParams({ category: categoryId });
    }
  };

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const groupedSections = useMemo(() => {
    return catalogCategories
      .filter((category) => selectedCategory === "all" || category.id === selectedCategory)
      .map((category) => {
        const customMatches = userData.customItems.filter((item) => {
          if (item.categoryId !== category.id) {
            return false;
          }
          if (requirementFilter !== "all" && item.requirement !== requirementFilter) {
            return false;
          }
          if (statusFilter === "completed" && !item.completed) {
            return false;
          }
          if (statusFilter === "remaining" && item.completed) {
            return false;
          }
          if (locationFilter !== "all") {
            return false;
          }
          if (normalizedQuery && !item.name.toLowerCase().includes(normalizedQuery)) {
            return false;
          }
          return true;
        });

        const catalogMatches = catalogItems.filter((item) => {
          if (!item.active || item.categoryId !== category.id) {
            return false;
          }
          const entry = stateById.get(item.id);
          const completed = entry?.completed ?? false;
          const effectiveReq = getEffectiveCatalogRequirement(item, stateById);

          if (requirementFilter !== "all" && effectiveReq !== requirementFilter) {
            return false;
          }
          if (statusFilter === "completed" && !completed) {
            return false;
          }
          if (statusFilter === "remaining" && completed) {
            return false;
          }
          if (locationFilter !== "all" && item.purchaseLocation !== locationFilter) {
            return false;
          }
          if (normalizedQuery) {
            const haystack = [
              item.name.en,
              item.name.bn,
              item.name.ar,
              item.note?.en ?? "",
              item.note?.bn ?? "",
              item.note?.ar ?? "",
            ]
              .join(" ")
              .toLowerCase();
            if (!haystack.includes(normalizedQuery)) {
              return false;
            }
          }
          return true;
        });

        return {
          category,
          customMatches,
          catalogMatches,
        };
      })
      .filter((section) => section.customMatches.length > 0 || section.catalogMatches.length > 0);
  }, [
    locationFilter,
    normalizedQuery,
    requirementFilter,
    selectedCategory,
    stateById,
    statusFilter,
    userData.customItems,
  ]);

  const showMedicalDisclaimer = selectedCategory === "all" || selectedCategory === "medicine";
  const showBaggageDisclaimer =
    selectedCategory === "all" || selectedCategory === "food" || selectedCategory === "household";

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-[17rem_minmax(0,1fr)] lg:items-start lg:gap-5 xl:grid-cols-[19rem_minmax(0,1fr)] xl:gap-6 print:block">
      <aside className="sidebar-scroll rounded-2xl border border-slate-200 bg-white p-4 shadow-xs xl:p-5 lg:sticky lg:top-20 lg:max-h-[calc(100vh-6rem)] lg:overflow-y-auto lg:overscroll-contain dark:border-slate-800 dark:bg-slate-900 print:mb-4 print:max-h-none print:overflow-visible print:border-0 print:p-0 print:shadow-none">
        <div>
          <div className="flex items-baseline justify-between gap-2">
            <h1 className="text-xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
              {t("checklist.title")}
            </h1>
            <span className="shrink-0 text-lg font-bold tabular-nums text-emerald-700 dark:text-emerald-400">
              {overallStats.percentage === null
                ? t("dashboard.notApplicable")
                : `${overallStats.percentage}%`}
            </span>
          </div>

          <div
            role="progressbar"
            aria-label={t("dashboard.overallProgress")}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={overallStats.percentage ?? 0}
            className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800"
          >
            <div
              className="h-full rounded-full bg-emerald-600 transition-all dark:bg-emerald-500"
              style={{ width: `${overallStats.percentage ?? 0}%` }}
            />
          </div>

          <div className="mt-1.5 flex items-center justify-between gap-2 text-xs text-slate-600 tabular-nums dark:text-slate-400">
            <span>
              {t("dashboard.completedCount", {
                completed: overallStats.completed,
                total: overallStats.total,
              })}
            </span>
            <span>{t("dashboard.remainingCount", { count: overallStats.remaining })}</span>
          </div>

          <p className="mt-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            {t("checklist.subtitle")}
          </p>
        </div>

        <div className="no-print mt-4">
          <button
            type="button"
            onClick={triggerPrint}
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <Printer className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t("exportBackup.printChecklist")}</span>
          </button>
        </div>

        <div className="no-print mt-4 space-y-3 border-t border-slate-200 pt-4 dark:border-slate-800">
          <div className="relative">
            <label htmlFor="checklist-search" className="sr-only">
              {t("checklist.searchLabel")}
            </label>
            <Search
              className="pointer-events-none absolute start-3 top-2.5 h-4 w-4 text-slate-400"
              aria-hidden="true"
            />
            <input
              id="checklist-search"
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder={t("checklist.searchPlaceholder")}
              className="w-full rounded-lg border border-slate-300 bg-white py-2 ps-9 pe-3 text-sm text-slate-900 placeholder:text-slate-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            />
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 lg:grid-cols-1">
            <div>
              <label htmlFor="filter-requirement" className="sr-only">
                {t("checklist.requirementFilterLabel")}
              </label>
              <select
                id="filter-requirement"
                aria-label={t("checklist.requirementFilterLabel")}
                value={requirementFilter}
                onChange={(event) =>
                  setRequirementFilter(event.target.value as Requirement | "all")
                }
                className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs text-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              >
                <option value="all">
                  {t("checklist.requirementFilterLabel")}: {t("checklist.allOption")}
                </option>
                <option value="required">{t("checklist.requirements.required")}</option>
                <option value="conditional">{t("checklist.requirements.conditional")}</option>
                <option value="optional">{t("checklist.requirements.optional")}</option>
              </select>
            </div>

            <div>
              <label htmlFor="filter-status" className="sr-only">
                {t("checklist.statusFilterLabel")}
              </label>
              <select
                id="filter-status"
                aria-label={t("checklist.statusFilterLabel")}
                value={statusFilter}
                onChange={(event) => setStatusFilter(event.target.value as StatusFilter)}
                className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs text-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              >
                <option value="all">
                  {t("checklist.statusFilterLabel")}: {t("checklist.allOption")}
                </option>
                <option value="remaining">{t("checklist.statusRemaining")}</option>
                <option value="completed">{t("checklist.statusCompleted")}</option>
              </select>
            </div>

            <div>
              <label htmlFor="filter-location" className="sr-only">
                {t("checklist.locationFilterLabel")}
              </label>
              <select
                id="filter-location"
                aria-label={t("checklist.locationFilterLabel")}
                value={locationFilter}
                onChange={(event) =>
                  setLocationFilter(event.target.value as PurchaseLocation | "all")
                }
                className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs text-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              >
                <option value="all">
                  {t("checklist.locationFilterLabel")}: {t("checklist.allOption")}
                </option>
                <option value="before-travel">{t("checklist.locations.before-travel")}</option>
                <option value="saudi-arabia">{t("checklist.locations.saudi-arabia")}</option>
                <option value="undetermined">{t("checklist.locations.undetermined")}</option>
              </select>
            </div>
          </div>

          <div className="border-t border-slate-200 pt-3 dark:border-slate-800">
            <p className="mb-2 text-xs font-semibold text-slate-600 dark:text-slate-400">
              {t("checklist.categoryFilterLabel")}
            </p>
            <div
              className="grid grid-cols-2 gap-1.5 sm:grid-cols-3 lg:flex lg:flex-col"
              role="group"
              aria-label={t("checklist.categoryFilterLabel")}
            >
              <button
                type="button"
                onClick={() => handleCategoryChange("all")}
                className={[
                  "flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-start text-xs font-medium transition-colors sm:px-3",
                  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600",
                  selectedCategory === "all"
                    ? "bg-blue-600 text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:bg-slate-800",
                ].join(" ")}
              >
                <span className="truncate">{t("checklist.allCategories")}</span>
              </button>
              {catalogCategories.map((category) => {
                const stats = categoryStats.get(category.id);
                const badge =
                  stats?.percentage === null || stats === undefined
                    ? t("dashboard.notApplicable")
                    : `${stats.percentage}%`;

                return (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => handleCategoryChange(category.id)}
                    className={[
                      "flex w-full items-center justify-between gap-1.5 rounded-lg px-2.5 py-1.5 text-start text-xs font-medium transition-colors sm:gap-2 sm:px-3",
                      "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600",
                      selectedCategory === category.id
                        ? "bg-blue-600 text-white"
                        : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:bg-slate-800",
                    ].join(" ")}
                  >
                    <span className="min-w-0 truncate">{category.name[language]}</span>
                    <span
                      className={
                        selectedCategory === category.id
                          ? "shrink-0 text-[11px] tabular-nums text-blue-100"
                          : "shrink-0 text-[11px] tabular-nums text-slate-500 dark:text-slate-400"
                      }
                    >
                      {badge}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </aside>

      <div className="min-w-0 space-y-4 sm:space-y-6">
        <CustomItemForm defaultCategoryId={selectedCategory} onAdd={addCustomItem} />

        <ChecklistDisclaimers
          showMedical={showMedicalDisclaimer}
          showBaggage={showBaggageDisclaimer}
        />

        {groupedSections.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white/70 p-6 text-start dark:border-slate-700 dark:bg-slate-900/50">
            <h2 className="text-base font-medium text-slate-900 dark:text-slate-100">
              {t("checklist.emptyTitle")}
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {t("checklist.emptyDescription")}
            </p>
            {(selectedCategory !== "all" ||
              searchQuery.trim().length > 0 ||
              requirementFilter !== "all" ||
              statusFilter !== "all" ||
              locationFilter !== "all") && (
              <button
                type="button"
                onClick={() => {
                  handleCategoryChange("all");
                  setSearchQuery("");
                  setRequirementFilter("all");
                  setStatusFilter("all");
                  setLocationFilter("all");
                }}
                className="mt-4 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                {t("checklist.actions.resetFilters")}
              </button>
            )}
          </div>
        ) : (
          <div className="space-y-6 print:space-y-4">
            {groupedSections.map(({ category, customMatches, catalogMatches }) => {
              const stats = categoryStats.get(category.id);
              const badge =
                stats?.percentage === null || stats === undefined
                  ? t("dashboard.notApplicable")
                  : `${stats.percentage}%`;

              return (
                <section key={category.id} className="space-y-3 print:space-y-2">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 print:border-b print:border-slate-300 print:pb-1">
                    <h2 className="min-w-0 text-base font-semibold text-slate-900 sm:text-lg dark:text-slate-100">
                      {category.name[language]}
                    </h2>
                    <p className="shrink-0 text-xs font-medium tabular-nums text-slate-600 dark:text-slate-400">
                      {t("dashboard.completedCount", {
                        completed: stats?.completed ?? 0,
                        total: stats?.total ?? 0,
                      })}{" "}
                      · {badge}
                    </p>
                  </div>

                  <ul className="grid grid-cols-1 gap-2.5 md:grid-cols-2 print:grid-cols-2 print:gap-2">
                    {customMatches.map((item) => (
                      <ChecklistItemRow
                        key={item.id}
                        kind="custom"
                        item={item}
                        onToggle={toggleCustomItem}
                        onUpdate={updateCustomItem}
                        onDelete={deleteCustomItem}
                      />
                    ))}
                    {catalogMatches.map((item) => {
                      const state = stateById.get(item.id);
                      return (
                        <ChecklistItemRow
                          key={item.id}
                          kind="catalog"
                          item={item}
                          completed={state?.completed ?? false}
                          requirementOverride={state?.requirementOverride}
                          onToggle={toggleCatalogItem}
                          onSetRequirementOverride={setCatalogItemRequirementOverride}
                        />
                      );
                    })}
                  </ul>
                </section>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
