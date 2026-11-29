import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";
import "../i18n";
import { AppPreferencesProvider } from "../app/providers/AppPreferencesProvider";
import { AppRoutes } from "../app/router";
import { catalogCategories, catalogItems } from "../data/catalog";
import { createShareSnapshot, encodeShareSnapshot } from "../services/sharing/sharePayload";
import type { UserData } from "../types";

function renderSharedRoute(initialEntry: string) {
  return render(
    <AppPreferencesProvider>
      <MemoryRouter initialEntries={[initialEntry]}>
        <AppRoutes />
      </MemoryRouter>
    </AppPreferencesProvider>,
  );
}

describe("SharedProgressPage", () => {
  it("renders a read-only summary from a URL hash snapshot with zero item-level details", () => {
    const userData: UserData = {
      schemaVersion: 1,
      displayName: "Zayd",
      preferences: { language: "en", theme: "light" },
      checklistState: [{ itemId: "doc-photos", completed: true }],
      customItems: [
        {
          id: "c1",
          categoryId: "essentials",
          name: "Private Custom Note",
          completed: true,
          requirement: "required",
          createdAt: "2026-11-30T00:00:00.000Z",
          updatedAt: "2026-11-30T00:00:00.000Z",
        },
      ],
      updatedAt: "2026-11-30T00:00:00.000Z",
    };

    const snapshot = createShareSnapshot(
      userData,
      catalogCategories,
      catalogItems,
      "2026-11-30T00:15:00.000Z",
    );
    snapshot.categories.push({
      id: "empty-category-check",
      completed: 0,
      total: 0,
      percentage: null,
    });
    const token = encodeShareSnapshot(snapshot);

    renderSharedRoute(`/share/snapshot#${token}`);

    expect(
      screen.getByRole("heading", { name: /Zayd — Shared Progress Summary/i }),
    ).toBeInTheDocument();
    expect(screen.getByText("Read-only snapshot")).toBeInTheDocument();
    expect(screen.getByText("N/A")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Start Your Own Tracker" })).toHaveAttribute(
      "href",
      "/",
    );
    expect(screen.queryByText("Private Custom Note")).not.toBeInTheDocument();
    expect(screen.queryByText("Passport-size photos")).not.toBeInTheDocument();
    expect(screen.queryByRole("checkbox")).not.toBeInTheDocument();
  });

  it("rejects malformed share payloads safely without mutating localStorage", () => {
    window.localStorage.clear();
    renderSharedRoute("/share/snapshot#corrupted-token");

    expect(
      screen.getByRole("heading", { name: "Invalid or unsupported share link" }),
    ).toBeInTheDocument();
    expect(window.localStorage.getItem("madinah-prep:user-data:v1")).toBeNull();
  });
});
