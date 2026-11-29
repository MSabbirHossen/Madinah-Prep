import { describe, expect, it, vi } from "vitest";
import { toPng } from "html-to-image";
import { exportDashboardAsPng, triggerPrint } from "./exportService";

vi.mock("html-to-image", () => ({
  toPng: vi.fn(async () => "data:image/png;base64,iVBORw0KGgo="),
}));

describe("exportService", () => {
  it("renders a PNG via html-to-image and triggers file download", async () => {
    const element = document.createElement("div");
    const clickSpy = vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(() => {});

    await exportDashboardAsPng(element, "test-dashboard.png");

    expect(toPng).toHaveBeenCalledTimes(1);
    expect(clickSpy).toHaveBeenCalledTimes(1);
    clickSpy.mockRestore();
  });

  it("calls window.print when triggering print/PDF export", () => {
    const printSpy = vi.spyOn(window, "print").mockImplementation(() => {});
    triggerPrint();
    expect(printSpy).toHaveBeenCalledTimes(1);
    printSpy.mockRestore();
  });
});
