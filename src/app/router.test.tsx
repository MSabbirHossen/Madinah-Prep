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
  it("supports free-text onboarding display name entry at / and editing in /settings", async () => {
    const user = userEvent.setup();
    renderAtRoute("/");

    expect(screen.getByRole("heading", { name: "Welcome to Madinah Prep" })).toBeInTheDocument();
    expect(screen.getAllByText("0%")).toHaveLength(10);

    await user.type(screen.getByLabelText("Display name"), "Tariq");
    await user.click(screen.getByRole("button", { name: "Save name" }));

    expect(screen.getByRole("heading", { name: "Assalamu Alaikum, Tariq" })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Edit name" })).not.toBeInTheDocument();

    await user.click(screen.getByRole("link", { name: "Settings" }));
    await user.click(screen.getByRole("button", { name: "Edit name" }));
    const editField = screen.getByLabelText("Display name");
    await user.clear(editField);
    await user.type(editField, "Tariqul Islam");
    await user.click(screen.getByRole("button", { name: "Save name" }));

    expect(screen.getByText("Tariqul Islam")).toBeInTheDocument();
    await user.click(screen.getByRole("link", { name: "Dashboard" }));
    expect(
      screen.getByRole("heading", { name: "Assalamu Alaikum, Tariqul Islam" }),
    ).toBeInTheDocument();
  });

  it("renders checklist at /checklist", () => {
    renderAtRoute("/checklist");
    expect(screen.getByRole("heading", { name: "Preparation Checklist" })).toBeInTheDocument();
  });

  it("renders invalid share link error safely on malformed /share/:token", () => {
    renderAtRoute("/share/sample-token");
    expect(
      screen.getByRole("heading", { name: "Invalid or unsupported share link" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Start Your Own Tracker" })).toHaveAttribute(
      "href",
      "/",
    );
  });

  it("renders strictly supplied developer info and clickable platform tiles at /developer", () => {
    const { container } = renderAtRoute("/developer");
    expect(screen.getByAltText("Portrait of Md. Sabbir Hossen")).toBeInTheDocument();
    expect(screen.getByText("Md. Sabbir Hossen")).toBeInTheDocument();
    expect(screen.getByText("Full-Stack Web Developer")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Connect with" })).toBeInTheDocument();

    const expectedTiles: Array<[string, string]> = [
      ["Telegram", "https://t.me/sabb1rhossen"],
      ["WhatsApp", "https://wa.me/+8801773511874"],
      ["Email", "mailto:mshossen724@gmail.com"],
      ["Portfolio", "https://msabbirhossen.github.io"],
      ["GitHub", "https://github.com/MSabbirHossen"],
      ["YouTube", "https://youtube.com/@sabb1rhossen"],
      ["Facebook", "https://web.facebook.com/sabb1rhossen/"],
      ["LinkedIn", "https://www.linkedin.com/in/sabb1rhossen/"],
      ["Discord", "https://discord.com/users/1330872545330860154"],
    ];

    for (const [name, href] of expectedTiles) {
      expect(screen.getByRole("link", { name })).toHaveAttribute("href", href);
    }
    expect(screen.getByRole("link", { name: "Connect with the developer" })).toHaveAttribute(
      "href",
      "/developer",
    );
    expect(
      screen.getByText(
        "Created by Md. Sabbir Hossen to help you prepare smoothly for your journey to Madinah and fulfill your dreams.",
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("img", { name: "QR code linking to the developer information page" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText("https://msabbirhossen.github.io/Madinah-Prep/developer"),
    ).toBeInTheDocument();
    expect(container.querySelectorAll("main a svg")).toHaveLength(17);
  });

  it("toggles extended developer overview via Read more and Show less", async () => {
    const user = userEvent.setup();
    renderAtRoute("/developer");

    expect(screen.queryByRole("heading", { name: "Core Identity" })).not.toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Read more" }));

    expect(screen.getByRole("heading", { name: "Core Identity" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Current Focus" })).not.toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Beyond Coding" })).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Show less" }));
    expect(screen.queryByRole("heading", { name: "Core Identity" })).not.toBeInTheDocument();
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
    expect(screen.getByRole("heading", { name: "مرحبًا بك في Madinah Prep" })).toBeInTheDocument();

    await user.selectOptions(screen.getByLabelText("المظهر"), "dark");
    expect(document.documentElement.classList.contains("dark")).toBe(true);
  });

  it("navigates across pages in Arabic RTL and switches cleanly to Bengali LTR", async () => {
    const user = userEvent.setup();
    renderAtRoute("/");

    expect(screen.getByRole("link", { name: "Skip to main content" })).toHaveAttribute(
      "href",
      "#main-content",
    );
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "0");

    await user.selectOptions(screen.getByLabelText("Language"), "ar");
    expect(document.documentElement.dir).toBe("rtl");
    await user.click(screen.getByRole("link", { name: "قائمة التحضير" }));
    expect(screen.getByRole("heading", { name: "قائمة التحضير" })).toBeInTheDocument();

    await user.selectOptions(screen.getByLabelText("اللغة"), "bn");
    expect(document.documentElement.lang).toBe("bn");
    expect(document.documentElement.dir).toBe("ltr");
    expect(screen.getByRole("heading", { name: "প্রস্তুতি চেকলিস্ট" })).toBeInTheDocument();
  });
});
