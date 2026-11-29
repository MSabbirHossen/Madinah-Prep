import type {
  CustomChecklistItem,
  Language,
  Requirement,
  ThemePreference,
  UserChecklistItemState,
  UserData,
} from "../../types";
import { CURRENT_USER_DATA_SCHEMA_VERSION } from "../storage/userData";

export const BACKUP_APP_ID = "madinah-prep";
export const BACKUP_FORMAT_VERSION = 1;
export const MAX_BACKUP_FILE_BYTES = 2 * 1024 * 1024;
const MAX_DISPLAY_NAME_LENGTH = 100;

export interface BackupFilePayload {
  app: typeof BACKUP_APP_ID;
  backupVersion: number;
  exportedAt: string;
  userData: UserData;
}

export type BackupParseError =
  "file-too-large" | "invalid-json" | "unsupported-version" | "invalid-schema";

export type BackupParseResult =
  { ok: true; data: UserData; exportedAt?: string } | { ok: false; error: BackupParseError };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isLanguage(value: unknown): value is Language {
  return value === "bn" || value === "en" || value === "ar";
}

function isThemePreference(value: unknown): value is ThemePreference {
  return value === "light" || value === "dark" || value === "system";
}

function isRequirement(value: unknown): value is Requirement {
  return value === "required" || value === "optional" || value === "conditional";
}

function parseChecklistState(raw: unknown): UserChecklistItemState[] | null {
  if (!Array.isArray(raw)) {
    return null;
  }

  const items: UserChecklistItemState[] = [];
  for (const entry of raw) {
    if (!isRecord(entry)) {
      return null;
    }
    if (typeof entry.itemId !== "string" || entry.itemId.trim().length === 0) {
      return null;
    }
    if (typeof entry.completed !== "boolean") {
      return null;
    }
    if (entry.requirementOverride !== undefined && !isRequirement(entry.requirementOverride)) {
      return null;
    }

    const normalized: UserChecklistItemState = {
      itemId: entry.itemId,
      completed: entry.completed,
    };
    if (entry.requirementOverride) {
      normalized.requirementOverride = entry.requirementOverride;
    }
    items.push(normalized);
  }
  return items;
}

function parseCustomItems(raw: unknown): CustomChecklistItem[] | null {
  if (!Array.isArray(raw)) {
    return null;
  }

  const items: CustomChecklistItem[] = [];
  const now = new Date().toISOString();
  for (const entry of raw) {
    if (!isRecord(entry)) {
      return null;
    }
    if (
      typeof entry.id !== "string" ||
      entry.id.trim().length === 0 ||
      typeof entry.categoryId !== "string" ||
      entry.categoryId.trim().length === 0 ||
      typeof entry.name !== "string" ||
      entry.name.trim().length === 0 ||
      typeof entry.completed !== "boolean" ||
      !isRequirement(entry.requirement)
    ) {
      return null;
    }

    items.push({
      id: entry.id,
      categoryId: entry.categoryId,
      name: entry.name.trim(),
      completed: entry.completed,
      requirement: entry.requirement,
      createdAt: typeof entry.createdAt === "string" ? entry.createdAt : now,
      updatedAt: typeof entry.updatedAt === "string" ? entry.updatedAt : now,
    });
  }
  return items;
}

function migrateLegacySchemaV0(raw: Record<string, unknown>): UserData | null {
  const checklistState = parseChecklistState(raw.checklistState ?? []);
  const customItems = parseCustomItems(raw.customItems ?? []);
  if (!checklistState || !customItems) {
    return null;
  }

  const rawPrefs = isRecord(raw.preferences) ? raw.preferences : {};
  const displayName = typeof raw.displayName === "string" ? raw.displayName.trim() : "";
  if (displayName.length > MAX_DISPLAY_NAME_LENGTH) {
    return null;
  }

  return {
    schemaVersion: CURRENT_USER_DATA_SCHEMA_VERSION,
    displayName,
    preferences: {
      language: isLanguage(rawPrefs.language) ? rawPrefs.language : "en",
      theme: isThemePreference(rawPrefs.theme) ? rawPrefs.theme : "system",
    },
    checklistState,
    customItems,
    updatedAt: typeof raw.updatedAt === "string" ? raw.updatedAt : new Date().toISOString(),
  };
}

function validateAndMigrateUserData(raw: unknown): BackupParseResult {
  if (!isRecord(raw)) {
    return { ok: false, error: "invalid-schema" };
  }

  let exportedAt: string | undefined;
  let candidate: Record<string, unknown> = raw;

  if ("backupVersion" in raw || "app" in raw || "userData" in raw) {
    if (raw.app !== BACKUP_APP_ID) {
      return { ok: false, error: "invalid-schema" };
    }
    if (
      typeof raw.backupVersion !== "number" ||
      !Number.isInteger(raw.backupVersion) ||
      raw.backupVersion < 1 ||
      raw.backupVersion > BACKUP_FORMAT_VERSION
    ) {
      return { ok: false, error: "unsupported-version" };
    }
    if (!isRecord(raw.userData)) {
      return { ok: false, error: "invalid-schema" };
    }
    if (typeof raw.exportedAt === "string") {
      exportedAt = raw.exportedAt;
    }
    candidate = raw.userData;
  }

  const schemaVersion = candidate.schemaVersion;
  if (
    typeof schemaVersion !== "number" ||
    !Number.isInteger(schemaVersion) ||
    schemaVersion < 0 ||
    schemaVersion > CURRENT_USER_DATA_SCHEMA_VERSION
  ) {
    return { ok: false, error: "unsupported-version" };
  }

  if (schemaVersion === 0) {
    const migrated = migrateLegacySchemaV0(candidate);
    if (!migrated) {
      return { ok: false, error: "invalid-schema" };
    }
    return { ok: true, data: migrated, exportedAt };
  }

  if (
    typeof candidate.displayName !== "string" ||
    candidate.displayName.length > MAX_DISPLAY_NAME_LENGTH
  ) {
    return { ok: false, error: "invalid-schema" };
  }
  if (!isRecord(candidate.preferences)) {
    return { ok: false, error: "invalid-schema" };
  }
  if (
    !isLanguage(candidate.preferences.language) ||
    !isThemePreference(candidate.preferences.theme)
  ) {
    return { ok: false, error: "invalid-schema" };
  }

  const checklistState = parseChecklistState(candidate.checklistState);
  const customItems = parseCustomItems(candidate.customItems);
  if (!checklistState || !customItems) {
    return { ok: false, error: "invalid-schema" };
  }

  if (typeof candidate.updatedAt !== "string" || Number.isNaN(Date.parse(candidate.updatedAt))) {
    return { ok: false, error: "invalid-schema" };
  }

  return {
    ok: true,
    exportedAt,
    data: {
      schemaVersion: CURRENT_USER_DATA_SCHEMA_VERSION,
      displayName: candidate.displayName.trim(),
      preferences: {
        language: candidate.preferences.language,
        theme: candidate.preferences.theme,
      },
      checklistState,
      customItems,
      updatedAt: candidate.updatedAt,
    },
  };
}

/**
 * Serializes personal user data without duplicating the static catalog.
 */
export function createBackupPayload(
  userData: UserData,
  exportedAt = new Date().toISOString(),
): BackupFilePayload {
  return {
    app: BACKUP_APP_ID,
    backupVersion: BACKUP_FORMAT_VERSION,
    exportedAt,
    userData,
  };
}

export function serializeBackup(userData: UserData): string {
  return JSON.stringify(createBackupPayload(userData), null, 2);
}

/**
 * Parses and validates an untrusted JSON backup string before any state mutation.
 */
export function parseBackupJson(rawText: string, byteLength?: number): BackupParseResult {
  const effectiveSize = byteLength ?? new TextEncoder().encode(rawText).byteLength;
  if (effectiveSize > MAX_BACKUP_FILE_BYTES) {
    return { ok: false, error: "file-too-large" };
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    return { ok: false, error: "invalid-json" };
  }

  return validateAndMigrateUserData(parsed);
}

export async function parseBackupFile(file: File): Promise<BackupParseResult> {
  if (file.size > MAX_BACKUP_FILE_BYTES) {
    return { ok: false, error: "file-too-large" };
  }
  const text = await file.text();
  return parseBackupJson(text, file.size);
}

export function downloadBackupJson(userData: UserData, filename?: string): void {
  const dateStamp = new Date().toISOString().slice(0, 10);
  const resolvedName = filename ?? `madinah-prep-backup-${dateStamp}.json`;
  const json = serializeBackup(userData);
  const blob = new Blob([json], { type: "application/json;charset=utf-8" });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = resolvedName;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}
