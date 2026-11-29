import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { describe, expect, it, vi } from "vitest";
import "../../i18n";
import { AppPreferencesProvider } from "../../app/providers/AppPreferencesProvider";
import { AppRoutes } from "../../app/router";
import { serializeBackup } from "../../services/backup/backupService";
import * as exportService from "../../services/export/exportService";
import { saveUserData } from "../../services/storage/userData";

function renderDashboard() {
  return render(
    <AppPreferencesProvider>
      <MemoryRouter initialEntries={["/"]}>
        <AppRoutes />
      </MemoryRouter>
    </AppPreferencesProvider>,
  );
}

describe("ExportBackupCard UI integration", () => {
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
    renderDashboard();

    const fileInput = screen.getByLabelText("Restore JSON Backup") as HTMLInputElement;
    const badFile = new File(["{invalid-json"], "bad.json", { type: "application/json" });
    await user.upload(fileInput, badFile);

    expect(screen.getByRole("alert")).toHaveTextContent("Selected file is not valid JSON.");
    expect(
      screen.getByRole("heading", { name: "Assalamu Alaikum, Original Student" }),
    ).toBeInTheDocument();
  });

  it("requires confirmation before replacing state on restore and updates UI on confirm", async () => {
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
      preferences: { language: "en", theme: "light" },
      checklistState: [{ itemId: "doc-photos", completed: true }],
      customItems: [],
      updatedAt: "2026-11-30T00:20:00.000Z",
    });

    const user = userEvent.setup();
    renderDashboard();

    const fileInput = screen.getByLabelText("Restore JSON Backup") as HTMLInputElement;
    const goodFile = new File([backupText], "backup.json", { type: "application/json" });
    await user.upload(fileInput, goodFile);

    expect(screen.getByRole("dialog", { name: "Confirm Backup Restore" })).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Assalamu Alaikum, Before Restore" }),
    ).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Replace & Restore" }));

    expect(
      screen.getByRole("heading", { name: "Assalamu Alaikum, Restored Student" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent("Backup restored successfully.");
  });

  it("triggers PNG export and print actions", async () => {
    const pngSpy = vi.spyOn(exportService, "exportDashboardAsPng").mockResolvedValue();
    const printSpy = vi.spyOn(exportService, "triggerPrint").mockImplementation(() => {});

    const user = userEvent.setup();
    renderDashboard();

    await user.click(screen.getByRole("button", { name: "Export PNG" }));
    expect(pngSpy).toHaveBeenCalledTimes(1);

    await user.click(screen.getByRole("button", { name: "Print / Save PDF" }));
    expect(printSpy).toHaveBeenCalledTimes(1);

    pngSpy.mockRestore();
    printSpy.mockRestore();
  });
});
