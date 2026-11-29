import { describe, expect, it } from "vitest";
import { formatMissingKeyFallback } from "./index";
import ar from "./locales/ar.json";
import bn from "./locales/bn.json";
import en from "./locales/en.json";

function collectLeafPaths(obj: Record<string, unknown>, prefix = ""): string[] {
  return Object.entries(obj).flatMap(([key, value]) => {
    const path = prefix ? `${prefix}.${key}` : key;
    if (typeof value === "object" && value !== null && !Array.isArray(value)) {
      return collectLeafPaths(value as Record<string, unknown>, path);
    }
    return [path];
  });
}

function getValueAtPath(obj: Record<string, unknown>, path: string): unknown {
  return path.split(".").reduce<unknown>((acc, part) => {
    if (typeof acc === "object" && acc !== null) {
      return (acc as Record<string, unknown>)[part];
    }
    return undefined;
  }, obj);
}

describe("i18n locale parity", () => {
  const enKeys = collectLeafPaths(en).sort();
  const bnKeys = collectLeafPaths(bn).sort();
  const arKeys = collectLeafPaths(ar).sort();

  it("keeps identical translation keys across en, bn, and ar", () => {
    expect(bnKeys).toEqual(enKeys);
    expect(arKeys).toEqual(enKeys);
  });

  it("has non-empty string values for every translation key", () => {
    for (const locale of [en, bn, ar]) {
      for (const key of enKeys) {
        const value = getValueAtPath(locale, key);
        expect(typeof value, `Expected string for ${key}`).toBe("string");
        expect((value as string).trim().length, `Empty string for ${key}`).toBeGreaterThan(0);
      }
    }
  });

  it("formats missing translation keys without exposing raw dot-separated paths", () => {
    expect(formatMissingKeyFallback("checklist.actions.resetFilters")).toBe("reset Filters");
    expect(formatMissingKeyFallback("exportBackup.errors.file-too-large")).toBe("file too large");
  });
});
