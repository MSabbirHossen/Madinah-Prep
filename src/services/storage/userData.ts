import type {
  CustomChecklistItem,
  Language,
  Requirement,
  ThemePreference,
  UserChecklistItemState,
  UserData,
} from "../../types";
import { loadPreferences, savePreferences } from "./preferences";

export const USER_DATA_STORAGE_KEY = "madinah-prep:user-data:v1";
export const CURRENT_USER_DATA_SCHEMA_VERSION = 1;

function isLanguage(value: unknown): value is Language {
  return value === "bn" || value === "en" || value === "ar";
}

function isThemePreference(value: unknown): value is ThemePreference {
  return value === "light" || value === "dark" || value === "system";
}

function isRequirement(value: unknown): value is Requirement {
  return value === "required" || value === "optional" || value === "conditional";
}

function sanitizeChecklistState(raw: unknown): UserChecklistItemState[] {
  if (!Array.isArray(raw)) {
    return [];
  }

  const sanitized: UserChecklistItemState[] = [];
  for (const entry of raw) {
    if (typeof entry !== "object" || entry === null) {
      continue;
    }
    const record = entry as Record<string, unknown>;
    if (typeof record.itemId !== "string" || record.itemId.trim().length === 0) {
      continue;
    }
    if (typeof record.completed !== "boolean") {
      continue;
    }
    const itemState: UserChecklistItemState = {
      itemId: record.itemId,
      completed: record.completed,
    };
    if (isRequirement(record.requirementOverride)) {
      itemState.requirementOverride = record.requirementOverride;
    }
    sanitized.push(itemState);
  }
  return sanitized;
}

function sanitizeCustomItems(raw: unknown): CustomChecklistItem[] {
  if (!Array.isArray(raw)) {
    return [];
  }

  const sanitized: CustomChecklistItem[] = [];
  for (const entry of raw) {
    if (typeof entry !== "object" || entry === null) {
      continue;
    }
    const record = entry as Record<string, unknown>;
    if (
      typeof record.id !== "string" ||
      record.id.trim().length === 0 ||
      typeof record.categoryId !== "string" ||
      record.categoryId.trim().length === 0 ||
      typeof record.name !== "string" ||
      record.name.trim().length === 0 ||
      typeof record.completed !== "boolean" ||
      !isRequirement(record.requirement)
    ) {
      continue;
    }

    const now = new Date().toISOString();
    sanitized.push({
      id: record.id,
      categoryId: record.categoryId,
      name: record.name,
      completed: record.completed,
      requirement: record.requirement,
      createdAt: typeof record.createdAt === "string" ? record.createdAt : now,
      updatedAt: typeof record.updatedAt === "string" ? record.updatedAt : now,
    });
  }
  return sanitized;
}

/**
 * Builds a clean initial UserData record with zero completed items.
 */
export function createDefaultUserData(): UserData {
  return {
    schemaVersion: CURRENT_USER_DATA_SCHEMA_VERSION,
    displayName: "",
    preferences: loadPreferences(),
    checklistState: [],
    customItems: [],
    updatedAt: new Date().toISOString(),
  };
}

/**
 * Loads UserData safely from localStorage, returning defaults if missing or malformed.
 */
export function loadUserData(): UserData {
  const defaults = createDefaultUserData();

  try {
    const raw = window.localStorage.getItem(USER_DATA_STORAGE_KEY);
    if (!raw) {
      return defaults;
    }

    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null) {
      return defaults;
    }

    const record = parsed as Record<string, unknown>;
    const rawPrefs =
      typeof record.preferences === "object" && record.preferences !== null
        ? (record.preferences as Record<string, unknown>)
        : {};

    return {
      schemaVersion:
        typeof record.schemaVersion === "number"
          ? record.schemaVersion
          : CURRENT_USER_DATA_SCHEMA_VERSION,
      displayName: typeof record.displayName === "string" ? record.displayName : "",
      preferences: {
        language: isLanguage(rawPrefs.language) ? rawPrefs.language : defaults.preferences.language,
        theme: isThemePreference(rawPrefs.theme) ? rawPrefs.theme : defaults.preferences.theme,
      },
      checklistState: sanitizeChecklistState(record.checklistState),
      customItems: sanitizeCustomItems(record.customItems),
      updatedAt: typeof record.updatedAt === "string" ? record.updatedAt : defaults.updatedAt,
    };
  } catch {
    return defaults;
  }
}

/**
 * Persists UserData and keeps standalone preferences in sync for initial load.
 */
export function saveUserData(userData: UserData): void {
  savePreferences(userData.preferences);
  try {
    window.localStorage.setItem(USER_DATA_STORAGE_KEY, JSON.stringify(userData));
  } catch {
    // Ignore storage quota or restricted-mode errors so UI stays responsive.
  }
}
