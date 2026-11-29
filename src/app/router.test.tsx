import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";
import "../i18n";
import { AppPreferencesProvider } from "./providers/AppPreferencesProvider";
import { AppRoutes } from "./router";

function renderAtRoute(initialEntry: string) {
  return render(
    <AppPreferencesProvider>
      <MemoryRouter initialEntries={[initialEntry]}>
        <AppRoutes />
      </MemoryRouter>
    </AppPreferencesProvider>,
  );
}

describe("AppRoutes & Foundation Shell", () => {
  it("renders dashboard at /", () => {
    renderAtRoute("/");
    expect(screen.getByRole("heading", { name: "Preparation Dashboard" })).toBeInTheDocument();
  });

  it("renders checklist shell at /checklist", () => {
    renderAtRoute("/checklist");
    expect(screen.getByRole("heading", { name: "Preparation Checklist" })).toBeInTheDocument();
    expect(screen.getByText(/0%/)).toBeInTheDocument();
  });

  it("renders read-only shared progress shell at /share/:token", () => {
    renderAtRoute("/share/sample-token");
    expect(screen.getByRole("heading", { name: "Shared Progress Summary" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Start Your Own Tracker" })).toHaveAttribute(
      "href",
      "/",
    );
  });

  it("renders strictly supplied developer info at /developer", () => {
    renderAtRoute("/developer");
    expect(screen.getByText("Md. Sabbir Hossen")).toBeInTheDocument();
    expect(screen.getByText("Junior MERN Stack Developer")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /msabbirhossen\.github\.io/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /github\.com\/MSabbirHossen/i })).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /linkedin\.com\/in\/sabb1rhossen/i }),
    ).toBeInTheDocument();
    expect(screen.queryByText(/@/)).not.toBeInTheDocument();
  });

  it("renders localized not-found page on unknown routes", () => {
    renderAtRoute("/does-not-exist");
    expect(screen.getByRole("heading", { name: "Page not found" })).toBeInTheDocument();
  });

  it("switches language to Arabic with RTL direction and toggles dark theme", async () => {
    const user = userEvent.setup();
    renderAtRoute("/");

    await user.selectOptions(screen.getByLabelText("Language"), "ar");
    expect(document.documentElement.lang).toBe("ar");
    expect(document.documentElement.dir).toBe("rtl");
    expect(screen.getByRole("heading", { name: "لوحة متابعة الاستعداد" })).toBeInTheDocument();

    await user.selectOptions(screen.getByLabelText("المظهر"), "dark");
    expect(document.documentElement.classList.contains("dark")).toBe(true);
  });
});
