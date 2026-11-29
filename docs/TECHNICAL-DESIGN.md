# Madinah Prep — Technical Design

**Version:** 1.0  
**Reference PRD:** [PRD.md](./PRD.md)  
**Project Rules:** [project-rulebook.md](../.agents/rules/project-rulebook.md)  

---

## 1. Architecture Overview

Madinah Prep is a **frontend-only, local-first single-page application (SPA)**. All user state is stored locally in the browser (`localStorage`), with no backend server, user accounts, database, or analytics in v1.

### Core Architectural Boundaries
- **Static Catalog vs. User State**: The curated preparation catalog (`src/data/catalog/`) is read-only and versioned independently from user progress (`UserData` in `localStorage`).
- **Domain Separation**: UI components (`src/components/`, `src/pages/`) consume typed hooks/services and never implement raw `localStorage` parsing, backup migrations, or URL decoding directly.
- **Untrusted Input Boundary**: Imported JSON backups and share-link payloads are validated for schema version, shape, types, and size before entering application state.

---

## 2. Technology Stack

| Area | Choice | Purpose |
| :--- | :--- | :--- |
| UI Framework | React | Component-driven UI |
| Language | TypeScript | Strict static typing across data and services |
| Build Tool | Vite | Fast dev server and optimized static bundle |
| Styling | Tailwind CSS | Utility-first styling with logical CSS properties for RTL |
| Routing | React Router | Client-side navigation |
| Icons | Lucide React | Consistent UI iconography |
| Localization | `i18next` / `react-i18next` | `bn`, `en`, and `ar` UI localization |
| Persistence | Browser `localStorage` | Local-first user data and preferences |
| Image Export | `html-to-image` | Dashboard PNG export |
| PDF / Print | CSS `@media print` | A4 portrait printable checklist and dashboard |
| Testing | Vitest + React Testing Library | Unit, domain-logic, and UI integration tests |
| Code Quality | ESLint + Prettier | Static analysis and consistent formatting |

---

## 3. Routing & Directory Structure

### 3.1 Routes
| Route | Page Component | Purpose |
| :--- | :--- | :--- |
| `/` | `DashboardPage` | Onboarding (first visit / name setup) and preparation progress dashboard |
| `/checklist` | `ChecklistPage` | Categorized preparation checklist, completion controls, and custom items |
| `/share/:token` | `SharedProgressPage` | Read-only shared summary snapshot with CTA to start a personal tracker |
| `/developer` | `DeveloperPage` | Developer profile using strictly supplied details (`FR-062`–`FR-064`) |
| `*` | `NotFoundPage` | Localized 404 fallback |

> Note: `/share/:token` may store the compact payload in the URL hash (`#...`) while preserving a clean, shareable route.

### 3.2 Source Layout
```text
src/
├── app/
│   ├── App.tsx
│   ├── router.tsx
│   └── providers/
├── components/
│   ├── layout/
│   ├── checklist/
│   ├── dashboard/
│   ├── forms/
│   └── shared/
├── pages/
│   ├── DashboardPage.tsx
│   ├── ChecklistPage.tsx
│   ├── SharedProgressPage.tsx
│   ├── DeveloperPage.tsx
│   └── NotFoundPage.tsx
├── data/
│   └── catalog/
│       ├── categories.json
│       ├── items.json
│       └── catalog-meta.json
├── i18n/
│   ├── index.ts
│   └── locales/
│       ├── bn.json
│       ├── en.json
│       └── ar.json
├── hooks/
├── services/
│   ├── storage/
│   ├── backup/
│   ├── sharing/
│   └── export/
├── types/
├── utils/
└── styles/
```

---

## 4. Data Contracts & Schema Design

### 4.1 Static Catalog Contract (`src/data/catalog/`)
```ts
export type Language = "bn" | "en" | "ar";
export type Requirement = "required" | "optional" | "conditional";
export type PurchaseLocation =
  | "before-travel"
  | "saudi-arabia"
  | "either"
  | "undetermined";

export interface CatalogItem {
  id: string;
  categoryId: string;
  name: Record<Language, string>;
  quantity?: Partial<Record<Language, string>>;
  note?: Partial<Record<Language, string>>;
  requirement: Requirement;
  purchaseLocation: PurchaseLocation;
  source: {
    page: number[];
    originalText: string;
    originalMarkers: string[];
    verificationStatus: "verified" | "needs-review";
  };
  active: boolean;
}
```
- `catalog-meta.json` tracks catalog version, source document identifier, and review metadata (`FR-023`).
- `categories.json` stores the localized category registry (`id`, `name: Record<Language, string>`, and display order) matching the taxonomy in [CATALOG-REVIEW.md](./CATALOG-REVIEW.md#L34-L49).

### 4.2 Personal User Data Contract (`localStorage`)
```ts
export interface UserPreferences {
  language: Language;
  theme: "light" | "dark" | "system";
}

export interface UserChecklistItemState {
  itemId: string;
  completed: boolean;
  requirementOverride?: Requirement;
}

export interface CustomChecklistItem {
  id: string;
  categoryId: string;
  name: string;
  completed: boolean;
  requirement: Requirement;
  createdAt: string;
  updatedAt: string;
}

export interface UserData {
  schemaVersion: number;
  displayName: string;
  preferences: UserPreferences;
  checklistState: UserChecklistItemState[];
  customItems: CustomChecklistItem[];
  updatedAt: string;
}
```
- New users initialize with `checklistState: []` and `customItems: []` (0% progress regardless of PDF checkmarks).

---

## 5. Core Service Modules (`src/services/`)

### 5.1 Progress Engine (`src/utils/` or domain module)
- **Applicable Required Set**:
  - Active catalog items where effective requirement (`requirementOverride ?? item.requirement`) is `"required"` (note: `"conditional"` items are excluded unless explicitly opted in as `"required"` by the user; `"optional"` items are excluded by default).
  - Custom items where `requirement === "required"`.
- **Formula & Counts (`FR-026`)**:
  - `remainingRequired = totalRequired - completedRequired`
  - `percentage = totalRequired === 0 ? null : Math.round((completedRequired / totalRequired) * 100)`
- When `totalRequired === 0` for a category, UI renders `"N/A"` instead of `100%` (`FR-030`). Always display completed/remaining counts alongside percentages.

### 5.2 Storage Service (`src/services/storage/`)
- Reads and writes `UserData` safely under a versioned storage key.
- Catches `SecurityError`, `QuotaExceededError`, and `JSON.parse` failures so unavailable or corrupted `localStorage` degrades gracefully.
- Never stores secrets or sensitive identity fields.
- Pairs with UI/onboarding notices explaining that data is browser-local, does not sync across devices, can be lost if site data is cleared, and should be backed up via JSON export (PRD Section 6.5).

### 5.3 Backup & Restore Service (`src/services/backup/`)
- **Export**: Serializes `UserData` (including `schemaVersion`, excluding static catalog JSON) as a downloadable `.json` file.
- **Import / Restore**:
  1. Parse JSON safely inside `try/catch`.
  2. Enforce payload size/type/shape validation and check `schemaVersion`.
  3. Run explicit version migrations if an older supported `schemaVersion` is detected (`FR-050`).
  4. Prompt user confirmation before overwriting existing local data (`FR-047`).
  5. Surface a clear localized error on rejection without mutating current state (`FR-048`).

### 5.4 Sharing Service (`src/services/sharing/`)
- **Privacy Guarantee (`FR-032`, `FR-033`)**: Payload includes **only** `version`, `displayName`, `overallProgress` (completed, total, percentage), `categoryProgress[]` (categoryId, completed, total, percentage/N/A), `createdAt`, and branding metadata. Zero item IDs, item titles, custom item names, or notes are serialized.
- **Encoding**: Compact Base64URL-encoded UTF-8 JSON snapshot embedded in URL hash or `:token` segment, created only when triggered by the user.
- **Validation**: Decode, enforce maximum payload size, validate schema/types, sanitize rendered text via React's default escaping (never `dangerouslySetInnerHTML`), and display an invalid-link state on malformed payloads.

### 5.5 Export & Print Service (`src/services/export/`)
- **PNG Export**: Uses `html-to-image` on a dedicated/styled dashboard capture container; verifies `bn`, `en`, and `ar` font rendering and theme background fidelity.
- **Print / Save as PDF**: `@media print` rules configure `@page { size: A4 portrait; }`, hide navigation, interactive buttons, and screen-only controls, and apply `break-inside: avoid` on checklist item rows where practical.

---

## 6. Localization, RTL, Theme & Accessibility Architecture

- **Languages (`src/i18n/`)**: `bn`, `en`, `ar`. Document attributes `lang` and `dir` (`dir="rtl"` for `ar`, `dir="ltr"` for `bn`/`en`) update reactively when language changes.
- **RTL Layout Strategy**: Use Tailwind logical utilities (`ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, `end-*`, `text-start`, `border-s-*`) and mirror directional icons in RTL where appropriate.
- **Translation Guardrails**: Automated tests verify key parity across `bn.json`, `en.json`, and `ar.json`; missing keys are flagged in development/test mode and never leaked raw to end users.
- **Themes & Visual System**: Support `light`, `dark`, and `system` (via `prefers-color-scheme` listener) persisted in `UserPreferences`. Use a calm, minimal, neutral slate/gray foundation with restrained blue primary actions and muted green completion states.
- **Accessibility & Mobile-First (`NFR-002`, `NFR-007`, Section 7)**: Enforce zero horizontal overflow on small screens, semantic headings and landmarks, keyboard operability with visible focus rings, `aria-label` on icon-only buttons, WCAG 2.2 AA-oriented contrast, and `prefers-reduced-motion` support.

---

## 7. Testing Strategy

- **Unit Tests (Vitest)**:
  - Progress calculation (`required`, `optional`, `conditional`, `"N/A"` empty category).
  - Catalog integrity (`id` uniqueness, schema validation, `needs-review` tracking).
  - Share payload round-trip, summary-only field allowlist, and malformed payload rejection.
  - Backup export/import validation, migration, and error cases.
  - `localStorage` fallback behavior on read/write failures.
- **Component & Integration Tests (React Testing Library)**:
  - Free-text onboarding and display name editing.
  - Checklist toggling, persistence across remounts, and custom item CRUD.
  - Language switching (`bn` / `en` / `ar`), `dir="rtl"` propagation, and theme switching.
  - Shared summary read-only view and CTA behavior.
  - Backup restore confirmation modal and print-mode CSS/class visibility.

---

## 8. Open Design Decisions (PRD Section 14)

The following items from [PRD.md](./PRD.md#L647-L660) remain open and do not block Phase 1 foundation work:
1. Meanings of source markers `H/B` and `⬅️`.
2. Correct readings/translations of OCR-unclear catalog entries.
3. Intended quantities/units for ambiguous food/medicine items.
4. Whether users can override catalog requirement classifications per item (`requirementOverride` is modeled as optional in `UserChecklistItemState` pending confirmation).
5. Whether the share summary should offer a hide-name option.
6. Final deployment target (GitHub Pages vs. Vercel — affects router base path/SPA fallback config).
