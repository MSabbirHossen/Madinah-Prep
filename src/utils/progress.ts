import type {
  CatalogCategory,
  CatalogItem,
  CustomChecklistItem,
  Requirement,
  UserChecklistItemState,
} from "../types";

export interface ProgressStats {
  completed: number;
  total: number;
  remaining: number;
  percentage: number | null;
}

export interface CategoryProgressStats extends ProgressStats {
  categoryId: string;
}

export function getEffectiveCatalogRequirement(
  item: CatalogItem,
  stateById: ReadonlyMap<string, UserChecklistItemState>,
): Requirement {
  return stateById.get(item.id)?.requirementOverride ?? item.requirement;
}

export function calculateProgress(
  catalogItems: readonly CatalogItem[],
  checklistState: readonly UserChecklistItemState[],
  customItems: readonly CustomChecklistItem[],
): ProgressStats {
  const stateById = new Map(checklistState.map((entry) => [entry.itemId, entry]));

  let total = 0;
  let completed = 0;

  for (const item of catalogItems) {
    if (!item.active) {
      continue;
    }
    const effectiveRequirement = getEffectiveCatalogRequirement(item, stateById);
    if (effectiveRequirement !== "required") {
      continue;
    }
    total += 1;
    if (stateById.get(item.id)?.completed) {
      completed += 1;
    }
  }

  for (const customItem of customItems) {
    if (customItem.requirement !== "required") {
      continue;
    }
    total += 1;
    if (customItem.completed) {
      completed += 1;
    }
  }

  return {
    completed,
    total,
    remaining: total - completed,
    percentage: total === 0 ? null : Math.round((completed / total) * 100),
  };
}

export function calculateCategoryProgress(
  categories: readonly CatalogCategory[],
  catalogItems: readonly CatalogItem[],
  checklistState: readonly UserChecklistItemState[],
  customItems: readonly CustomChecklistItem[],
): CategoryProgressStats[] {
  return categories.map((category) => {
    const categoryCatalogItems = catalogItems.filter((item) => item.categoryId === category.id);
    const categoryCustomItems = customItems.filter((item) => item.categoryId === category.id);
    const stats = calculateProgress(categoryCatalogItems, checklistState, categoryCustomItems);

    return {
      categoryId: category.id,
      ...stats,
    };
  });
}
