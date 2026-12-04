import { create as createQrCode } from "qrcode";
import { useMemo } from "react";

const QUIET_ZONE_MODULES = 2;

interface QrCodeSvgProps {
  value: string;
  label: string;
  className?: string;
}

export function QrCodeSvg({ value, label, className }: QrCodeSvgProps) {
  const { totalSize, pathData } = useMemo(() => {
    const qr = createQrCode(value, { errorCorrectionLevel: "M" });
    const moduleCount = qr.modules.size;
    const segments: string[] = [];

    for (let row = 0; row < moduleCount; row += 1) {
      for (let col = 0; col < moduleCount; col += 1) {
        if (qr.modules.get(row, col)) {
          segments.push(`M${col + QUIET_ZONE_MODULES},${row + QUIET_ZONE_MODULES}h1v1h-1z`);
        }
      }
    }

    return {
      totalSize: moduleCount + QUIET_ZONE_MODULES * 2,
      pathData: segments.join(""),
    };
  }, [value]);

  return (
    <svg
      role="img"
      aria-label={label}
      viewBox={`0 0 ${totalSize} ${totalSize}`}
      shapeRendering="crispEdges"
      className={className}
    >
      <rect width={totalSize} height={totalSize} fill="#ffffff" />
      <path d={pathData} fill="#0f172a" />
    </svg>
  );
}
