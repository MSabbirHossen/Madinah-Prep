import { describe, expect, it, vi } from "vitest";
import { savePreferences } from "./preferences";
import {
  CURRENT_USER_DATA_SCHEMA_VERSION,
  USER_DATA_STORAGE_KEY,
  loadUserData,
  saveUserData,
} from "./userData";

describe("userData storage service", () => {
  it("starts a new user with empty checklistState, empty customItems, and hydrated preferences", () => {
    savePreferences({ language: "bn", theme: "dark" });

    const loaded = loadUserData();
    expect(loaded.schemaVersion).toBe(CURRENT_USER_DATA_SCHEMA_VERSION);
    expect(loaded.displayName).toBe("");
    expect(loaded.checklistState).toEqual([]);
    expect(loaded.customItems).toEqual([]);
    expect(loaded.preferences).toEqual({ language: "bn", theme: "dark" });
  });

  it("persists and reloads userData cleanly", () => {
    const data = loadUserData();
    data.displayName = "Abdullah";
    data.checklistState = [{ itemId: "doc-photos", completed: true }];
    saveUserData(data);

    const reloaded = loadUserData();
    expect(reloaded.displayName).toBe("Abdullah");
    expect(reloaded.checklistState).toEqual([{ itemId: "doc-photos", completed: true }]);
  });

  it("recovers safely from corrupted JSON and invalid array entries", () => {
    window.localStorage.setItem(USER_DATA_STORAGE_KEY, "{not-valid-json");
    const recovered = loadUserData();
    expect(recovered.checklistState).toEqual([]);
    expect(recovered.customItems).toEqual([]);

    window.localStorage.setItem(
      USER_DATA_STORAGE_KEY,
      JSON.stringify({
        displayName: 123,
        checklistState: [
          { itemId: "", completed: true },
          { itemId: "doc-photos", completed: true },
        ],
        customItems: [{ id: "bad" }],
      }),
    );
    const sanitized = loadUserData();
    expect(sanitized.displayName).toBe("");
    expect(sanitized.checklistState).toEqual([{ itemId: "doc-photos", completed: true }]);
    expect(sanitized.customItems).toEqual([]);
  });

  it("does not throw when localStorage is unavailable", () => {
    const getItemSpy = vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new DOMException("Blocked", "SecurityError");
    });
    const setItemSpy = vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new DOMException("Quota exceeded", "QuotaExceededError");
    });

    const data = loadUserData();
    expect(data.checklistState).toEqual([]);
    expect(() => saveUserData(data)).not.toThrow();

    getItemSpy.mockRestore();
    setItemSpy.mockRestore();
  });
});
