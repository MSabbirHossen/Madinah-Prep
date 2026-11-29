# Madinah Prep — Project Rulebook

This rulebook defines the non-negotiable engineering, data integrity, privacy, and UX standards for **Madinah Prep** (*Your journey to Madinah, organized.*), derived from [Madinah-Prep-PRD.md](../../Madinah-Prep-PRD.md).

---

## 1. Architecture & Tech Stack Discipline
- **Approved Stack**: React, TypeScript, Vite, Tailwind CSS, React Router, Lucide React, `i18next` / `react-i18next`, `html-to-image`, Vitest + React Testing Library, ESLint, and Prettier.
- **Canonical Routes**: Support `/`, `/checklist`, `/share/:token`, `/developer`, and `*` (Not-found page).
- **Separation of Concerns**: Keep domain logic strictly separated across `src/data/catalog/`, `src/services/{storage,backup,sharing,export}/`, `src/i18n/`, `src/components/`, and `src/pages/`. Never embed storage parsing, backup migration, or progress math inside presentational components.
- **Dependency Restraint**: Avoid adding heavy third-party libraries when built-in Web APIs, Tailwind utilities, or existing dependencies suffice. Keep mobile bundle load fast.

### Prohibited (v1 Non-Goals)
- Adding a backend server, hosted database, authentication/login flow, live collaboration, or third-party analytics/telemetry.
- Adding shopping/payment/vendor integrations, official university integrations, airline-rule verification APIs, or native mobile wrappers.

---

## 2. Local-First Privacy & Untrusted Input
- **Zero Off-Device Transmission**: User display names, checklist completion states, custom items, and personal notes must remain in browser `localStorage` unless the user explicitly exports a file or creates a share link. Never store secrets or sensitive identity information in `localStorage`.
- **Local-Storage Transparency**: Clearly inform users in the UI and documentation that local data does not sync across devices, clearing browser/site data may erase progress, and periodic JSON backups are recommended.
- **Explicit Share Consent & Read-Only Snapshot**:
  - Generate read-only share snapshots only on explicit user action; make clear that a share link is a point-in-time snapshot that does not auto-update.
  - A share payload (`/share/:token` or URL hash) may contain **only** display name, overall progress, category-level progress, completed/remaining counts, and version/branding metadata.
  - Shared pages must be strictly read-only and include a call to action to start a personal tracker.
  - **Never** include item-level checklist details, custom item names, or private notes in a share link.
- **Untrusted Input Validation**:
  - Treat every imported JSON backup and URL share payload as untrusted input.
  - Validate schema version, payload shape, field types, and size limits before rendering or modifying state.
  - Reject malformed or unsupported backups with a clear, localized error message, and always ask user confirmation before replacing existing `localStorage` data.
  - Handle unavailable or corrupted `localStorage` gracefully without crashing the app.
- **Schema Versioning**: Retain `schemaVersion` in persisted user data and keep the static catalog separate from personal backup files. Support explicit migration logic when schema versions evolve.

---

## 3. Catalog Integrity & Source Traceability
The initial catalog is sourced from `মদিনা-বাজার.pdf` and must remain auditable.

1. **Zero Pre-Checked Progress**: Source PDF checkmarks are historical metadata only. A new user's checklist must always start at **0%** completion.
2. **Stable IDs & Catalog Metadata**: Every catalog item must have a stable unique `id` so catalog updates never silently orphan or erase user progress. Include catalog version metadata (`catalog-meta.json`) and base requirement classifications on explicit source wording where possible (flagging unclear ones for review).
3. **Preserve Unresolved Markers**:
   - `SA` = can/should be purchased in Saudi Arabia.
   - `H/B` and `⬅️` = **unknown meaning**; keep them preserved as unresolved until explicitly clarified.
4. **No Guessing or Invented Translations**:
   - Never fabricate English or Arabic translations, quantities, or units for garbled OCR text or ambiguous entries (e.g., unclear notebook/diary entries, `মাহি এক্সচেঞ্জ`, `মিসবাহ`, `লেজার`, `মেরিন`, ambiguous spice/sugar/salt units).
   - Mark uncertain items with `verificationStatus: "needs-review"` and track them in the catalog review report (`docs/CATALOG-REVIEW.md`); never present unresolved items as verified.
5. **Traceable Consolidation**: Merge duplicate source items only when they clearly refer to the exact same item, and retain all source page references and original text. Never silently delete important source items; document any merged, removed, or reclassified entries in `docs/CATALOG-REVIEW.md`.

---

## 4. Onboarding, Progress & Checklist Rules
- **Free-Text Display Name**: Allow users to enter their display name as free text (never force selection from a predefined name list) and change it later anytime.
- **Requirement Classifications**: Every item is classified as `required`, `optional`, or `conditional`.
- **Progress Formula**:
  - `Overall progress = completed applicable required items / total applicable required items × 100`
  - Include applicable `required` catalog items and custom items marked `required`.
  - Exclude `optional` items from the progress denominator by default.
  - Exclude `conditional` items by default unless the user explicitly opts to treat them as required.
- **Empty Denominator Rule**: A category with 0 applicable required items must display **`N/A`** (never `100%`). Always display counts alongside percentages.
- **Custom Items**: Users can create, edit, and delete custom items (with name, category, and requirement classification), and the UI must clearly distinguish catalog items from custom items.

---

## 5. Multilingual, RTL, Theme & Accessibility Rules
- **First-Class Languages**: Support Bengali (`bn`), English (`en`), and Arabic (`ar`) across UI and catalog data, persisting language choice locally.
- **Zero Hardcoded Strings**: Never hardcode user-facing copy in components. Detect missing translation keys in development/tests and never expose raw i18n keys in production.
- **True RTL Support**:
  - `bn` and `en` use LTR (`dir="ltr"`); `ar` uses RTL (`dir="rtl"`).
  - Use CSS logical properties (`ms-*`, `me-*`, `ps-*`, `pe-*`, `start`, `end`, `border-s-*`) instead of physical `left`/`right` utilities.
  - Verify directional icons, layout alignment, and navigation in full Arabic RTL flows.
- **Themes & Visual System**: Support `light`, `dark`, and `system` themes with local persistence. Follow a calm, minimal, neutral slate/gray palette with restrained blue primary actions and muted green completion states.
- **Mobile-First & WCAG 2.2 AA Practices**:
  - Prevent horizontal scrolling on small mobile viewports.
  - Ensure semantic landmarks/headings, keyboard operability, visible focus rings, accessible names (`aria-label`) for icon-only buttons, sufficient contrast, and respect for `prefers-reduced-motion`.

---

## 6. Exports, Print, Disclaimers & Developer Page
- **Print & PDF (A4 Portrait)**: Hide navigation bars, interactive buttons, and screen-only controls in `@media print` / print view; avoid splitting checklist rows across page breaks where practical.
- **PNG Export**: Verify dashboard PNG export cleanly renders `bn`, `en`, and `ar` text without clipped containers.
- **Medical & Baggage Disclaimers**:
  - Label the medical supplies category as informational only; never provide dosage, diagnosis, or treatment advice. Encourage consulting a qualified doctor or pharmacist.
  - Attribute hand-luggage/checked-baggage advice (liquids, honey, oil, sharp objects) to the source PDF and advise checking current airline and airport rules.
- **Developer Page (`/developer`)**: Display **only** the supplied developer details (Md. Sabbir Hossen, Junior MERN Stack Developer, Portfolio, GitHub, LinkedIn). Never invent an email address, phone number, or extra contact links.

---

## 7. Verification & Definition of Done Workflow
Before marking any task complete or committing code:
1. **Unit & Integration Tests**: Cover progress math (`N/A`, optional/conditional exclusion), catalog ID uniqueness/schema validation, share payload encoding/validation, backup validation/migration, storage error handling, and RTL/theme/custom-item UI flows using Vitest + React Testing Library.
2. **Quality Checks**: Run ESLint, Prettier formatting checks, TypeScript typechecking, and Vitest tests; confirm production `vite build` succeeds cleanly.
3. **Commit Discipline**: Follow [git-commits.md](./git-commits.md) for atomic, verified, Conventional Commits.
