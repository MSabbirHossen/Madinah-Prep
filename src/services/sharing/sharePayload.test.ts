import { describe, expect, it } from "vitest";
import { catalogCategories, catalogItems } from "../../data/catalog";
import type { UserData } from "../../types";
import {
  MAX_SHARE_TOKEN_LENGTH,
  SHARE_APP_ID,
  SHARE_PAYLOAD_VERSION,
  buildFullShareUrl,
  createShareSnapshot,
  decodeShareToken,
  encodeShareSnapshot,
} from "./sharePayload";

function makeSampleUserData(overrides: Partial<UserData> = {}): UserData {
  return {
    schemaVersion: 1,
    displayName: "সাব্বির — عبدالله",
    preferences: { language: "bn", theme: "light" },
    checklistState: [
      { itemId: "doc-photos", completed: true },
      { itemId: "clo-jubbah", completed: true },
    ],
    customItems: [
      {
        id: "custom-secret-1",
        categoryId: "essentials",
        name: "Private Passport Wallet Note",
        completed: true,
        requirement: "required",
        createdAt: "2026-11-30T00:00:00.000Z",
        updatedAt: "2026-11-30T00:00:00.000Z",
      },
    ],
    updatedAt: "2026-11-30T00:00:00.000Z",
    ...overrides,
  };
}

describe("sharePayload service", () => {
  it("encodes and decodes multilingual summary snapshots without leaking item-level data", () => {
    const userData = makeSampleUserData();
    const snapshot = createShareSnapshot(
      userData,
      catalogCategories,
      catalogItems,
      "2026-11-30T00:10:00.000Z",
    );

    const token = encodeShareSnapshot(snapshot);
    const decoded = decodeShareToken(token);

    expect(decoded.ok).toBe(true);
    if (!decoded.ok) {
      return;
    }

    expect(decoded.data.name).toBe("সাব্বির — عبدالله");
    expect(decoded.data.overall.completed).toBe(3);
    expect(decoded.data.categories).toHaveLength(9);

    const serialized = JSON.stringify(decoded.data);
    expect(serialized).not.toContain("doc-photos");
    expect(serialized).not.toContain("clo-jubbah");
    expect(serialized).not.toContain("custom-secret-1");
    expect(serialized).not.toContain("Private Passport Wallet Note");
    expect(serialized).not.toContain("Passport-size photos");
  });

  it("rejects oversized tokens", () => {
    const huge = "A".repeat(MAX_SHARE_TOKEN_LENGTH + 1);
    expect(decodeShareToken(huge)).toEqual({ ok: false, error: "too-large" });
  });

  it("rejects malformed base64 or invalid JSON", () => {
    expect(decodeShareToken("not!valid*base64")).toEqual({
      ok: false,
      error: "invalid-payload",
    });
    expect(decodeShareToken("e30")).toEqual({
      ok: false,
      error: "unsupported-version",
    });
  });

  it("rejects unsupported versions and tampered counts", () => {
    const badVersion = btoa(JSON.stringify({ v: 99, app: SHARE_APP_ID }))
      .replace(/\+/g, "-")
      .replace(/\//g, "_")
      .replace(/=+$/g, "");
    expect(decodeShareToken(badVersion)).toEqual({
      ok: false,
      error: "unsupported-version",
    });

    const tamperedCounts = btoa(
      JSON.stringify({
        v: SHARE_PAYLOAD_VERSION,
        app: SHARE_APP_ID,
        name: "Test",
        createdAt: "2026-11-30T00:00:00.000Z",
        overall: { completed: 10, total: 5, percentage: 200 },
        categories: [],
      }),
    )
      .replace(/\+/g, "-")
      .replace(/\//g, "_")
      .replace(/=+$/g, "");
    expect(decodeShareToken(tamperedCounts)).toEqual({
      ok: false,
      error: "invalid-payload",
    });
  });

  it("builds full share URLs cleanly for both root and subpath deployments", () => {
    expect(buildFullShareUrl("/share/snapshot#abc", "https://madinah-prep.vercel.app", "/")).toBe(
      "https://madinah-prep.vercel.app/share/snapshot#abc",
    );
    expect(
      buildFullShareUrl("/share/snapshot#abc", "https://msabbirhossen.github.io", "/Madinah-Prep/"),
    ).toBe("https://msabbirhossen.github.io/Madinah-Prep/share/snapshot#abc");
  });
});
