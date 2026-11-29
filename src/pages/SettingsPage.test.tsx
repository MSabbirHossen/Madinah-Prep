import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";
import "../i18n";
import { AppPreferencesProvider } from "../app/providers/AppPreferencesProvider";
import { AppRoutes } from "../app/router";
import { serializeBackup } from "../services/backup/backupService";
import { loadUserData, saveUserData } from "../services/storage/userData";

function renderSettings() {
  return render(
    <AppPreferencesProvider>
      <MemoryRouter initialEntries={["/settings"]}>
        <AppRoutes />
      </MemoryRouter>
    </AppPreferencesProvider>,
  );
}

describe("SettingsPage & BackupRestoreCard", () => {
  it("rejects invalid JSON backup files with an error and preserves existing state", async () => {
    saveUserData({
      schemaVersion: 1,
      displayName: "Original Student",
      preferences: { language: "en", theme: "light" },
      checklistState: [{ itemId: "doc-photos", completed: true }],
      customItems: [],
      updatedAt: "2026-11-30T00:00:00.000Z",
    });

    const user = userEvent.setup();
    renderSettings();

    expect(screen.getByRole("heading", { name: "Settings & Backup" })).toBeInTheDocument();

    const fileInput = screen.getByLabelText("Restore JSON Backup") as HTMLInputElement;
    const badFile = new File(["{invalid-json"], "bad.json", { type: "application/json" });
    await user.upload(fileInput, badFile);

    expect(screen.getByRole("alert")).toHaveTextContent("Selected file is not valid JSON.");
    expect(loadUserData().displayName).toBe("Original Student");
  });

  it("requires confirmation before replacing state on restore and updates localStorage on confirm", async () => {
    saveUserData({
      schemaVersion: 1,
      displayName: "Before Restore",
      preferences: { language: "en", theme: "light" },
      checklistState: [],
      customItems: [],
      updatedAt: "2026-11-30T00:00:00.000Z",
    });

    const backupText = serializeBackup({
      schemaVersion: 1,
      displayName: "Restored Student",
      preferences: { language: "bn", theme: "dark" },
      checklistState: [{ itemId: "doc-photos", completed: true }],
      customItems: [],
      updatedAt: "2026-11-30T00:20:00.000Z",
    });

    const user = userEvent.setup();
    renderSettings();

    const fileInput = screen.getByLabelText("Restore JSON Backup") as HTMLInputElement;
    const goodFile = new File([backupText], "backup.json", { type: "application/json" });
    await user.upload(fileInput, goodFile);

    expect(screen.getByRole("dialog", { name: "Confirm Backup Restore" })).toBeInTheDocument();
    expect(loadUserData().displayName).toBe("Before Restore");

    await user.click(screen.getByRole("button", { name: "Replace & Restore" }));

    expect(loadUserData().displayName).toBe("Restored Student");
    expect(screen.getByRole("status")).toHaveTextContent("ব্যাকআপ সফলভাবে রিস্টোর হয়েছে।");
  });
});
