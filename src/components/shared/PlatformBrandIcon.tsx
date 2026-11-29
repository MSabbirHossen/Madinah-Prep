export type DeveloperPlatformKey =
  | "portfolioLabel"
  | "githubLabel"
  | "linkedinLabel"
  | "emailLabel"
  | "whatsappLabel"
  | "telegramLabel"
  | "youtubeLabel"
  | "facebookLabel"
  | "discordLabel";

export function PlatformBrandIcon({ platform }: { platform: DeveloperPlatformKey }) {
  switch (platform) {
    case "portfolioLabel":
      return (
        <svg viewBox="0 0 24 24" className="h-7 w-7 shrink-0" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="10.5" fill="#6366F1" />
          <ellipse cx="12" cy="12" rx="4.5" ry="10" stroke="#FFFFFF" strokeWidth="1.6" />
          <path d="M2 12h20M4 7.5h16M4 16.5h16" stroke="#FFFFFF" strokeWidth="1.6" />
        </svg>
      );

    case "githubLabel":
      return (
        <svg
          viewBox="0 0 24 24"
          className="h-7 w-7 shrink-0 text-[#24292E] dark:text-slate-100"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 1.5C6.2 1.5 1.5 6.2 1.5 12c0 4.65 3.01 8.59 7.19 9.98.52.1.72-.23.72-.5 0-.25-.01-1.08-.01-1.96-2.64.49-3.32-.64-3.53-1.23-.12-.3-.63-1.23-1.08-1.48-.37-.2-.9-.69-.01-.7.83-.01 1.42.76 1.62 1.08.95 1.6 2.47 1.15 3.08.87.09-.68.37-1.15.67-1.41-2.33-.27-4.78-1.17-4.78-5.19 0-1.14.41-2.09 1.08-2.83-.11-.27-.47-1.35.1-2.8 0 0 .88-.28 2.89 1.08A10.1 10.1 0 0 1 12 6.57c.89 0 1.79.12 2.63.36 2.01-1.37 2.89-1.08 2.89-1.08.57 1.45.21 2.53.1 2.8.67.74 1.08 1.68 1.08 2.83 0 4.03-2.46 4.92-4.8 5.18.38.33.71.96.71 1.95 0 1.41-.01 2.54-.01 2.89 0 .28.19.61.73.5A10.52 10.52 0 0 0 22.5 12c0-5.8-4.7-10.5-10.5-10.5Z"
          />
        </svg>
      );

    case "linkedinLabel":
      return (
        <svg viewBox="0 0 24 24" className="h-7 w-7 shrink-0" fill="none" aria-hidden="true">
          <rect x="1.5" y="1.5" width="21" height="21" rx="4" fill="#0A66C2" />
          <path
            d="M7.25 18.25H4.5V9.6h2.75v8.65ZM5.87 8.4a1.6 1.6 0 1 1 0-3.2 1.6 1.6 0 0 1 0 3.2ZM19.25 18.25h-2.75v-4.2c0-1-.02-2.29-1.4-2.29-1.4 0-1.61 1.09-1.61 2.22v4.27H10.75V9.6h2.64v1.18h.04c.37-.7 1.27-1.43 2.61-1.43 2.79 0 3.21 1.84 3.21 4.23v4.67Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "emailLabel":
      return (
        <svg viewBox="0 0 24 24" className="h-7 w-7 shrink-0" fill="none" aria-hidden="true">
          <rect x="1.5" y="3.5" width="21" height="17" rx="3.2" fill="#EA4335" />
          <path
            d="M3.5 6.25 12 12.6l8.5-6.35"
            stroke="#FFFFFF"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M3.5 17.5V7l8.5 6.3L20.5 7v10.5"
            stroke="#FFFFFF"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.35"
          />
        </svg>
      );

    case "whatsappLabel":
      return (
        <svg viewBox="0 0 24 24" className="h-7 w-7 shrink-0" fill="none" aria-hidden="true">
          <path
            d="M12 1.5a10.4 10.4 0 0 0-9.05 15.55L1.5 22.5l5.6-1.47A10.5 10.5 0 1 0 12 1.5Z"
            fill="#25D366"
          />
          <path
            d="M9.15 7.75c-.22-.48-.45-.49-.66-.5h-.56c-.2 0-.52.08-.79.37-.27.3-1.04 1.01-1.04 2.47s1.07 2.86 1.22 3.06c.15.2 2.06 3.3 5.09 4.5 2.52.99 3.03.79 3.58.74.55-.05 1.76-.72 2.01-1.42.25-.7.25-1.3.18-1.42-.08-.13-.27-.2-.57-.35s-1.76-.87-2.04-.97c-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.18.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.18-.3-.02-.46.13-.61l.45-.52c.15-.18.2-.3.3-.5.1-.2.05-.37-.02-.52l-.91-2.2Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "telegramLabel":
      return (
        <svg viewBox="0 0 24 24" className="h-7 w-7 shrink-0" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="10.5" fill="#229ED9" />
          <path
            d="m17.5 7.4-2.1 9.9c-.16.7-.57.87-1.15.54l-3.18-2.34-1.53 1.48c-.17.17-.31.31-.64.31l.23-3.23 5.89-5.32c.25-.22-.06-.35-.4-.13l-7.28 4.58-3.13-.98c-.68-.21-.69-.68.14-1.01l12.23-4.72c.57-.2 1.07.14.92.92Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "youtubeLabel":
      return (
        <svg viewBox="0 0 24 24" className="h-7 w-7 shrink-0" fill="none" aria-hidden="true">
          <path
            d="M22.2 7.2a2.8 2.8 0 0 0-1.97-1.98C18.49 4.75 12 4.75 12 4.75s-6.49 0-8.23.47A2.8 2.8 0 0 0 1.8 7.2C1.33 8.95 1.33 12 1.33 12s0 3.05.47 4.8a2.8 2.8 0 0 0 1.97 1.98c1.74.47 8.23.47 8.23.47s6.49 0 8.23-.47a2.8 2.8 0 0 0 1.97-1.98c.47-1.75.47-4.8.47-4.8s0-3.05-.47-4.8Z"
            fill="#FF0000"
          />
          <path d="M9.8 15.1V8.9l5.5 3.1-5.5 3.1Z" fill="#FFFFFF" />
        </svg>
      );

    case "facebookLabel":
      return (
        <svg viewBox="0 0 24 24" className="h-7 w-7 shrink-0" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="10.5" fill="#1877F2" />
          <path
            d="M15.9 12.8l.46-3H13.5V7.85c0-.82.4-1.62 1.69-1.62H16.5V3.68s-1.19-.2-2.32-.2c-2.37 0-3.92 1.44-3.92 4.04v2.28H7.65v3h2.61v7.25a10.6 10.6 0 0 0 3.24 0V12.8h2.4Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "discordLabel":
      return (
        <svg viewBox="0 0 24 24" className="h-7 w-7 shrink-0" fill="none" aria-hidden="true">
          <rect x="1.5" y="1.5" width="21" height="21" rx="5" fill="#5865F2" />
          <path
            d="M17.3 8.1a12.8 12.8 0 0 0-3.17-.99l-.4.82a11.7 11.7 0 0 0-3.46 0l-.4-.82a12.8 12.8 0 0 0-3.17.99C4.7 11.1 4.15 14.03 4.42 16.91a12.9 12.9 0 0 0 3.88 1.98l.83-1.36a8.3 8.3 0 0 1-1.31-.64l.32-.25a9.1 9.1 0 0 0 7.72 0l.32.25c-.42.25-.86.46-1.31.64l.83 1.36a12.9 12.9 0 0 0 3.88-1.98c.32-3.34-.55-6.24-2.28-8.81ZM9.5 15.13c-.75 0-1.37-.7-1.37-1.55s.61-1.56 1.37-1.56 1.38.7 1.37 1.56c0 .85-.61 1.55-1.37 1.55Zm5 0c-.75 0-1.37-.7-1.37-1.55s.61-1.56 1.37-1.56 1.38.7 1.37 1.56c0 .85-.61 1.55-1.37 1.55Z"
            fill="#FFFFFF"
          />
        </svg>
      );
  }
}
