const FALLBACK_PUBLIC_BASE = "https://msabbirhossen.github.io/Madinah-Prep/";

export function getDeveloperQrUrl(): string {
  if (typeof window === "undefined") {
    return new URL("developer", FALLBACK_PUBLIC_BASE).toString();
  }

  const { origin, hostname } = window.location;
  if (hostname === "localhost" || hostname === "127.0.0.1") {
    return new URL("developer", FALLBACK_PUBLIC_BASE).toString();
  }

  const baseUrl = new URL(import.meta.env.BASE_URL || "/", origin);
  return new URL("developer", baseUrl).toString();
}
