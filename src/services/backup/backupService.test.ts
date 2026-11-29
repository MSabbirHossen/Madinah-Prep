import { describe, expect, it } from "vitest";
import type { UserData } from "../../types";
import {
  BACKUP_APP_ID,
  BACKUP_FORMAT_VERSION,
  MAX_BACKUP_FILE_BYTES,
  createBackupPayload,
  parseBackupJson,
  serializeBackup,
} from "./backupService";

const SAMPLE_USER_DATA: UserData = {
  schemaVersion: 1,
  displayName: "Abdullah",
  preferences: { language: "bn", theme: "dark" },
  checklistState: [
    { itemId: "doc-photos", completed: true },
    { itemId: "ess-bicycle", completed: false, requirementOverride: "required" },
  ],
  customItems: [
    {
      id: "c-1",
      categoryId: "essentials",
      name: "Ihram belt",
      completed: true,
      requirement: "required",
      createdAt: "2026-11-30T00:00:00.000Z",
      updatedAt: "2026-11-30T00:00:00.000Z",
    },
  ],
  updatedAt: "2026-11-30T00:00:00.000Z",
};

describe("backupService", () => {
  it("serializes userData without duplicating static catalog entries and parses back cleanly", () => {
    const json = serializeBackup(SAMPLE_USER_DATA);
    expect(json).not.toContain("originalMarkers");
    expect(json).not.toContain("Passport-size photos");

    const parsed = parseBackupJson(json);
    expect(parsed.ok).toBe(true);
    if (parsed.ok) {
      expect(parsed.data).toEqual(SAMPLE_USER_DATA);
    }
  });

  it("migrates supported legacy schemaVersion 0 payloads to schemaVersion 1", () => {
    const legacy = JSON.stringify({
      schemaVersion: 0,
      displayName: "Legacy User",
      checklistState: [{ itemId: "doc-photos", completed: true }],
      customItems: [],
    });

    const result = parseBackupJson(legacy);
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.data.schemaVersion).toBe(1);
      expect(result.data.displayName).toBe("Legacy User");
      expect(result.data.preferences).toEqual({ language: "en", theme: "system" });
      expect(result.data.checklistState).toEqual([{ itemId: "doc-photos", completed: true }]);
    }
  });

  it("rejects oversized files, invalid JSON, and unsupported schema versions", () => {
    expect(parseBackupJson("{}", MAX_BACKUP_FILE_BYTES + 1)).toEqual({
      ok: false,
      error: "file-too-large",
    });

    expect(parseBackupJson("{bad-json")).toEqual({
      ok: false,
      error: "invalid-json",
    });

    const futureBackup = JSON.stringify({
      app: BACKUP_APP_ID,
      backupVersion: BACKUP_FORMAT_VERSION + 1,
      exportedAt: "2026-11-30T00:00:00.000Z",
      userData: SAMPLE_USER_DATA,
    });
    expect(parseBackupJson(futureBackup)).toEqual({
      ok: false,
      error: "unsupported-version",
    });

    const futureUserSchema = JSON.stringify({
      ...createBackupPayload(SAMPLE_USER_DATA),
      userData: { ...SAMPLE_USER_DATA, schemaVersion: 99 },
    });
    expect(parseBackupJson(futureUserSchema)).toEqual({
      ok: false,
      error: "unsupported-version",
    });
  });

  it("rejects wrong app identifier and malformed nested fields", () => {
    const wrongApp = JSON.stringify({
      app: "other-app",
      backupVersion: 1,
      exportedAt: "2026-11-30T00:00:00.000Z",
      userData: SAMPLE_USER_DATA,
    });
    expect(parseBackupJson(wrongApp)).toEqual({
      ok: false,
      error: "invalid-schema",
    });

    const malformedItems = JSON.stringify({
      ...createBackupPayload(SAMPLE_USER_DATA),
      userData: {
        ...SAMPLE_USER_DATA,
        checklistState: [{ itemId: "", completed: "yes" }],
      },
    });
    expect(parseBackupJson(malformedItems)).toEqual({
      ok: false,
      error: "invalid-schema",
    });
  });
});
