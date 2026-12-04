import { Check, Copy, ExternalLink, Share2 } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";
import { catalogCategories, catalogItems } from "../../data/catalog";
import { useUserData } from "../../hooks/useUserData";
import {
  buildFullShareUrl,
  buildShareRoutePath,
  createShareSnapshot,
  encodeShareSnapshot,
} from "../../services/sharing/sharePayload";

export function ShareSummaryCard() {
  const { t } = useTranslation();
  const { userData } = useUserData();
  const [sharePath, setSharePath] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleGenerate = () => {
    const snapshot = createShareSnapshot(userData, catalogCategories, catalogItems);
    const token = encodeShareSnapshot(snapshot);
    setSharePath(buildShareRoutePath(token));
    setCopied(false);
  };

  const fullShareUrl =
    sharePath && typeof window !== "undefined"
      ? buildFullShareUrl(sharePath, window.location.origin)
      : sharePath;

  const handleCopy = async () => {
    if (!fullShareUrl) {
      return;
    }
    try {
      await navigator.clipboard.writeText(fullShareUrl);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="no-print rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4 lg:flex-col xl:flex-row xl:items-start">
        <div className="min-w-0 flex-1">
          <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            {t("share.cardTitle")}
          </h2>
          <p className="mt-1 max-w-2xl text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            {t("share.cardDescription")}
          </p>
        </div>

        <button
          type="button"
          onClick={handleGenerate}
          className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-lg border border-blue-200 bg-blue-50 px-3.5 py-2 text-sm font-medium whitespace-nowrap text-blue-700 transition-colors hover:bg-blue-100 sm:w-auto lg:w-full xl:w-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-blue-900 dark:bg-blue-950/60 dark:text-blue-300 dark:hover:bg-blue-900/60"
        >
          <Share2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{sharePath ? t("share.regenerateButton") : t("share.generateButton")}</span>
        </button>
      </div>

      {sharePath && fullShareUrl && (
        <div className="mt-4 space-y-2.5 border-t border-slate-200 pt-4 dark:border-slate-800">
          <label
            htmlFor="share-link-input"
            className="block text-xs font-medium text-slate-700 dark:text-slate-300"
          >
            {t("share.linkLabel")}
          </label>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <input
              id="share-link-input"
              type="text"
              readOnly
              value={fullShareUrl}
              onFocus={(event) => event.target.select()}
              className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-xs text-slate-800 sm:min-w-0 sm:flex-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
            />
            <div className="flex flex-wrap items-center gap-2 sm:shrink-0">
              <button
                type="button"
                onClick={() => void handleCopy()}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-blue-600 px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-blue-700 sm:flex-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                ) : (
                  <Copy className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                )}
                <span>{copied ? t("share.copiedButton") : t("share.copyButton")}</span>
              </button>
              <Link
                to={sharePath}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 sm:flex-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                <span>{t("share.previewLink")}</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
