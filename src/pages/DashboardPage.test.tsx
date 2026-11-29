import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { describe, expect, it, vi } from "vitest";
import "../i18n";
import { AppPreferencesProvider } from "../app/providers/AppPreferencesProvider";
import { AppRoutes } from "../app/router";
import * as exportService from "../services/export/exportService";
import { decodeShareToken } from "../services/sharing/sharePayload";
import { saveUserData } from "../services/storage/userData";

function renderDashboard() {
  return render(
    <AppPreferencesProvider>
      <MemoryRouter initialEntries={["/"]}>
        <AppRoutes />
      </MemoryRouter>
    </AppPreferencesProvider>,
  );
}

describe("DashboardPage sharing and exports", () => {
  it("generates a summary-only share link only on explicit user action", async () => {
    saveUserData({
      schemaVersion: 1,
      displayName: "Hamza",
      preferences: { language: "en", theme: "light" },
      checklistState: [{ itemId: "doc-photos", completed: true }],
      customItems: [
        {
          id: "c-secret",
          categoryId: "essentials",
          name: "Secret Custom Checklist Entry",
          completed: true,
          requirement: "required",
          createdAt: "2026-11-30T00:00:00.000Z",
          updatedAt: "2026-11-30T00:00:00.000Z",
        },
      ],
      updatedAt: "2026-11-30T00:00:00.000Z",
    });

    const user = userEvent.setup();
    renderDashboard();

    expect(screen.queryByLabelText("Read-only share link")).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Create share link" }));
    const linkInput = screen.getByLabelText("Read-only share link") as HTMLInputElement;
    expect(linkInput.value).toContain("/share/snapshot#");

    const token = linkInput.value.split("#")[1] ?? "";
    const decoded = decodeShareToken(token);
    expect(decoded.ok).toBe(true);
    if (decoded.ok) {
      expect(decoded.data.name).toBe("Hamza");
      expect(decoded.data.overall.completed).toBe(2);
      const rawJson = JSON.stringify(decoded.data);
      expect(rawJson).not.toContain("Secret Custom Checklist Entry");
      expect(rawJson).not.toContain("doc-photos");
    }
  });

  it("triggers PNG export and print actions directly from the dashboard", async () => {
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
