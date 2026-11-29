import { toPng } from "html-to-image";

/**
 * Exports a DOM container as a PNG image using html-to-image.
 */
export async function exportDashboardAsPng(element: HTMLElement, filename?: string): Promise<void> {
  const isDark = document.documentElement.classList.contains("dark");
  const dataUrl = await toPng(element, {
    cacheBust: true,
    pixelRatio: 2,
    backgroundColor: isDark ? "#020617" : "#f8fafc",
    filter: (node) => {
      if (node instanceof HTMLElement && node.classList.contains("no-print")) {
        return false;
      }
      return true;
    },
  });

  const dateStamp = new Date().toISOString().slice(0, 10);
  const link = document.createElement("a");
  link.download = filename ?? `madinah-prep-dashboard-${dateStamp}.png`;
  link.href = dataUrl;
  document.body.appendChild(link);
  link.click();
  link.remove();
}

export function triggerPrint(): void {
  window.print();
}
