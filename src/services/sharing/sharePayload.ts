import type { CatalogCategory, CatalogItem, UserData } from "../../types";
import { calculateCategoryProgress, calculateProgress } from "../../utils/progress";

export const SHARE_PAYLOAD_VERSION = 1;
export const SHARE_APP_ID = "madinah-prep";
export const MAX_SHARE_TOKEN_LENGTH = 8192;
const MAX_DISPLAY_NAME_LENGTH = 100;
const MAX_CATEGORIES_COUNT = 30;

export interface ShareProgressMetric {
  completed: number;
  total: number;
  percentage: number | null;
}

export interface ShareCategoryMetric extends ShareProgressMetric {
  id: string;
}

export interface ShareSnapshot {
  v: number;
  app: typeof SHARE_APP_ID;
  name: string;
  createdAt: string;
  overall: ShareProgressMetric;
  categories: ShareCategoryMetric[];
}

export type ShareDecodeError = "too-large" | "unsupported-version" | "invalid-payload";

export type ShareDecodeResult =
  { ok: true; data: ShareSnapshot } | { ok: false; error: ShareDecodeError };

function toBase64Url(bytes: Uint8Array): string {
  let binary = "";
  for (const byte of bytes) {
    binary += String.fromCharCode(byte);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function fromBase64Url(token: string): Uint8Array | null {
  if (!/^[A-Za-z0-9_-]+$/.test(token)) {
    return null;
  }
  const padded =
    token.replace(/-/g, "+").replace(/_/g, "/") + "=".repeat((4 - (token.length % 4)) % 4);
  try {
    const binary = atob(padded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
  } catch {
    return null;
  }
}

function isValidMetric(raw: unknown): raw is ShareProgressMetric {
  if (typeof raw !== "object" || raw === null) {
    return false;
  }
  const record = raw as Record<string, unknown>;
  if (
    typeof record.completed !== "number" ||
    !Number.isInteger(record.completed) ||
    record.completed < 0
  ) {
    return false;
  }
  if (typeof record.total !== "number" || !Number.isInteger(record.total) || record.total < 0) {
    return false;
  }
  if (record.completed > record.total) {
    return false;
  }
  if (record.total === 0) {
    return record.percentage === null;
  }
  return (
    typeof record.percentage === "number" &&
    Number.isFinite(record.percentage) &&
    record.percentage >= 0 &&
    record.percentage <= 100
  );
}

/**
 * Creates a privacy-safe, summary-only snapshot containing only display name,
 * overall progress, category progress, and version/branding metadata.
 */
export function createShareSnapshot(
  userData: UserData,
  categories: readonly CatalogCategory[],
  catalogItems: readonly CatalogItem[],
  createdAt = new Date().toISOString(),
): ShareSnapshot {
  const overall = calculateProgress(catalogItems, userData.checklistState, userData.customItems);
  const categoryStats = calculateCategoryProgress(
    categories,
    catalogItems,
    userData.checklistState,
    userData.customItems,
  );

  return {
    v: SHARE_PAYLOAD_VERSION,
    app: SHARE_APP_ID,
    name: userData.displayName.trim().slice(0, MAX_DISPLAY_NAME_LENGTH),
    createdAt,
    overall: {
      completed: overall.completed,
      total: overall.total,
      percentage: overall.percentage,
    },
    categories: categoryStats.map((cat) => ({
      id: cat.categoryId,
      completed: cat.completed,
      total: cat.total,
      percentage: cat.percentage,
    })),
  };
}

export function encodeShareSnapshot(snapshot: ShareSnapshot): string {
  const json = JSON.stringify(snapshot);
  const bytes = new TextEncoder().encode(json);
  return toBase64Url(bytes);
}

export function buildShareRoutePath(token: string): string {
  return `/share/snapshot#${token}`;
}

export function buildFullShareUrl(
  sharePath: string,
  origin: string,
  baseUrl = import.meta.env.BASE_URL,
): string {
  const normalizedBase = baseUrl.replace(/\/+$/, "");
  return `${origin}${normalizedBase}${sharePath}`;
}

export function decodeShareToken(rawToken: string): ShareDecodeResult {
  const token = rawToken.trim();
  if (!token) {
    return { ok: false, error: "invalid-payload" };
  }
  if (token.length > MAX_SHARE_TOKEN_LENGTH) {
    return { ok: false, error: "too-large" };
  }

  const bytes = fromBase64Url(token);
  if (!bytes) {
    return { ok: false, error: "invalid-payload" };
  }

  let parsed: unknown;
  try {
    const json = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
    parsed = JSON.parse(json);
  } catch {
    return { ok: false, error: "invalid-payload" };
  }

  if (typeof parsed !== "object" || parsed === null) {
    return { ok: false, error: "invalid-payload" };
  }

  const record = parsed as Record<string, unknown>;
  if (record.v !== SHARE_PAYLOAD_VERSION) {
    return { ok: false, error: "unsupported-version" };
  }
  if (record.app !== SHARE_APP_ID) {
    return { ok: false, error: "invalid-payload" };
  }
  if (typeof record.name !== "string" || record.name.length > MAX_DISPLAY_NAME_LENGTH) {
    return { ok: false, error: "invalid-payload" };
  }
  if (typeof record.createdAt !== "string" || Number.isNaN(Date.parse(record.createdAt))) {
    return { ok: false, error: "invalid-payload" };
  }
  if (!isValidMetric(record.overall)) {
    return { ok: false, error: "invalid-payload" };
  }
  if (!Array.isArray(record.categories) || record.categories.length > MAX_CATEGORIES_COUNT) {
    return { ok: false, error: "invalid-payload" };
  }

  const categories: ShareCategoryMetric[] = [];
  for (const entry of record.categories) {
    if (typeof entry !== "object" || entry === null) {
      return { ok: false, error: "invalid-payload" };
    }
    const catRecord = entry as Record<string, unknown>;
    if (
      typeof catRecord.id !== "string" ||
      catRecord.id.trim().length === 0 ||
      catRecord.id.length > 50 ||
      !isValidMetric(catRecord)
    ) {
      return { ok: false, error: "invalid-payload" };
    }
    categories.push({
      id: catRecord.id,
      completed: catRecord.completed,
      total: catRecord.total,
      percentage: catRecord.percentage,
    });
  }

  return {
    ok: true,
    data: {
      v: SHARE_PAYLOAD_VERSION,
      app: SHARE_APP_ID,
      name: record.name,
      createdAt: record.createdAt,
      overall: {
        completed: record.overall.completed,
        total: record.overall.total,
        percentage: record.overall.percentage,
      },
      categories,
    },
  };
}
