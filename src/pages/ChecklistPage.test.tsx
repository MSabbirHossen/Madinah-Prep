import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";
import "../i18n";
import { AppPreferencesProvider } from "../app/providers/AppPreferencesProvider";
import { AppRoutes } from "../app/router";

function renderChecklist() {
  return render(
    <AppPreferencesProvider>
      <MemoryRouter initialEntries={["/checklist"]}>
        <AppRoutes />
      </MemoryRouter>
    </AppPreferencesProvider>,
  );
}

describe("ChecklistPage Core Tracker", () => {
  it("starts at 0% with no pre-checked items and persists completion across remount", async () => {
    const user = userEvent.setup();
    const { unmount } = renderChecklist();

    expect(screen.getAllByText("0%")).toHaveLength(10);

    const photoCheckbox = screen.getByLabelText("Mark Passport-size photos complete");
    expect(photoCheckbox).toHaveAttribute("role", "checkbox");
    expect(photoCheckbox).toHaveAttribute("aria-checked", "false");

    await user.click(photoCheckbox);
    const checkedBox = screen.getByLabelText("Mark Passport-size photos incomplete");
    expect(checkedBox).toHaveAttribute("role", "checkbox");
    expect(checkedBox).toHaveAttribute("aria-checked", "true");

    unmount();
    renderChecklist();

    expect(screen.getByLabelText("Mark Passport-size photos incomplete")).toHaveAttribute(
      "aria-checked",
      "true",
    );
  });

  it("allows adding, editing, and deleting a custom item", async () => {
    const user = userEvent.setup();
    renderChecklist();

    await user.type(screen.getByLabelText("Item name"), "Extra Ihram belt");
    await user.click(screen.getByRole("button", { name: "Add item" }));

    expect(screen.getByText("Extra Ihram belt")).toBeInTheDocument();
    expect(screen.getByText("Custom")).toBeInTheDocument();

    await user.click(screen.getByLabelText("Edit Extra Ihram belt"));
    const editInput = screen.getAllByLabelText("Item name").at(-1)!;
    await user.clear(editInput);
    await user.type(editInput, "Spare Ihram belt");
    await user.click(screen.getByRole("button", { name: "Save" }));

    expect(screen.getByText("Spare Ihram belt")).toBeInTheDocument();

    await user.click(screen.getByLabelText("Delete Spare Ihram belt"));
    expect(screen.queryByText("Spare Ihram belt")).not.toBeInTheDocument();
  });

  it("excludes conditional items until explicitly treated as required", async () => {
    const user = userEvent.setup();
    renderChecklist();

    const searchInput = screen.getByLabelText("Search items");
    await user.type(searchInput, "Bicycle");

    const bicycleCard = screen.getByText("Bicycle").closest("li")!;
    expect(within(bicycleCard).getByText("Conditional")).toBeInTheDocument();

    await user.click(within(bicycleCard).getByRole("button", { name: "Count as required" }));
    expect(within(bicycleCard).getByText("Required")).toBeInTheDocument();
    expect(
      within(bicycleCard).getByRole("button", { name: "Reset to conditional" }),
    ).toBeInTheDocument();
  });

  it("displays informational medical and source-attributed baggage disclaimers", () => {
    renderChecklist();
    expect(screen.getByText("Informational Medical List Only")).toBeInTheDocument();
    expect(screen.getByText("Source PDF Baggage Note")).toBeInTheDocument();
  });

  it("offers a reset filters action when search returns no matches", async () => {
    const user = userEvent.setup();
    renderChecklist();

    const searchInput = screen.getByLabelText("Search items");
    await user.type(searchInput, "zzz-no-such-item-xyz");

    expect(screen.getByRole("heading", { name: "No matching items" })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Reset filters" }));

    expect(screen.queryByRole("heading", { name: "No matching items" })).not.toBeInTheDocument();
    expect(screen.getByText("Passport-size photos")).toBeInTheDocument();
  });

  it("toggles catalog and custom items when clicking anywhere on the card without triggering on action buttons", async () => {
    const user = userEvent.setup();
    renderChecklist();

    await user.click(screen.getByText("Passport-size photos"));
    expect(screen.getByLabelText("Mark Passport-size photos incomplete")).toHaveAttribute(
      "aria-checked",
      "true",
    );

    await user.click(screen.getByText("Passport-size photos"));
    expect(screen.getByLabelText("Mark Passport-size photos complete")).toHaveAttribute(
      "aria-checked",
      "false",
    );

    await user.type(screen.getByLabelText("Item name"), "Card click belt");
    await user.click(screen.getByRole("button", { name: "Add item" }));

    await user.click(screen.getByText("Card click belt"));
    expect(screen.getByLabelText("Mark Card click belt incomplete")).toHaveAttribute(
      "aria-checked",
      "true",
    );

    await user.click(screen.getByLabelText("Edit Card click belt"));
    expect(screen.getByRole("button", { name: "Save" })).toBeInTheDocument();

    const searchInput = screen.getByLabelText("Search items");
    await user.type(searchInput, "Bicycle");
    const bicycleCard = screen.getByText("Bicycle").closest("li")!;
    await user.click(within(bicycleCard).getByRole("button", { name: "Count as required" }));
    expect(within(bicycleCard).getByLabelText("Mark Bicycle complete")).toHaveAttribute(
      "aria-checked",
      "false",
    );
  });
});
