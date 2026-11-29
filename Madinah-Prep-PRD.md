# Madinah Prep --- Product Requirements Document (PRD)

**Version:** 1.0\
**Date:** 29 November 2026\
**Status:** Draft for implementation\
**Tagline:** Your journey to Madinah, organized.

## 1. Product Overview

Madinah Prep is a responsive, multilingual, local-first preparation
tracker for students preparing to travel to Madinah, particularly
incoming students of the Islamic University of Madinah.

The initial catalog is based on the user-provided Bengali PDF,
**"মদিনা-বাজার.pdf"**. The PDF is a source checklist, not a verified
statement that every listed item is mandatory or suitable for every
student.

### Vision

Help incoming students prepare for their journey to Madinah in a clear,
organized, accessible, and language-friendly way---without requiring an
account or sending personal checklist data to a server.

### Product Principles

1.  Local-first privacy: checklist data stays in the user's browser
    unless the user explicitly exports or shares a summary.
2.  No forced account: no registration, login, or backend is required.
3.  Student-controlled progress: PDF checkmarks must never pre-check a
    new user's items.
4.  Transparent catalog: preserve source references and flag unclear
    text instead of guessing.
5.  Multilingual by design: Bengali, English, and Arabic are first-class
    languages; Arabic uses RTL.
6.  Flexible preparation: users can add personal items and adjust
    applicable requirements.
7.  Portable data: users can export and restore a JSON backup.

## 2. Goals and Non-Goals

### Goals

-   Provide a categorized preparation checklist.
-   Support Bengali, English, and Arabic interfaces and item labels.
-   Let users record their own completion state.
-   Show overall and category-level progress.
-   Allow custom checklist items.
-   Exclude optional items from default progress calculations.
-   Share a read-only summary without exposing individual checklist
    items.
-   Export a dashboard image and print/save an A4 checklist or dashboard
    as PDF.
-   Export and restore user data through a validated JSON backup.
-   Provide a developer information page.
-   Work on mobile, tablet, and desktop.

### Non-Goals

The initial release will not provide accounts/authentication, cloud
synchronization, live collaboration, shopping/payment/vendor
integrations, official university integration, medical advice,
airline-rule verification, or native mobile apps.

## 3. Target Users and Main Journey

### Primary users

Incoming international students preparing to travel to Madinah,
especially students who benefit from Bengali, English, or Arabic
content.

### Main user journey

1.  Open the application.
2.  Select a language and theme, or use defaults.
3.  Enter a display name.
4.  Review preparation categories.
5.  Mark applicable required items complete.
6.  Add personal items.
7.  Review overall and category progress.
8.  Optionally export a PNG/PDF or JSON backup.
9.  Optionally create a read-only progress summary link.

## 4. Functional Requirements

### 4.1 Onboarding

-   **FR-001:** Allow the user to enter a display name as free text.
-   **FR-002:** Do not require selection from a predefined name list.
-   **FR-003:** Allow the user to change their display name later.
-   **FR-004:** A new user's checklist starts at 0%, regardless of
    source PDF checkmarks.
-   **FR-005:** Offer Bengali, English, and Arabic language choices.

### 4.2 Checklist and catalog

-   **FR-006:** Display items grouped by category.
-   **FR-007:** Give each catalog item a stable unique ID.
-   **FR-008:** Support Bengali, English, and Arabic item names;
    localize notes and quantities where available.
-   **FR-009:** Each item has a requirement classification: `required`,
    `optional`, or `conditional`.
-   **FR-010:** Optional items are excluded from progress calculations
    by default.
-   **FR-011:** Conditional items are excluded by default unless the
    user explicitly treats them as required for their own preparation.
-   **FR-012:** Users can mark items complete or incomplete.
-   **FR-013:** Users can add, edit, and delete custom items.
-   **FR-014:** Custom items support a name, category, and requirement
    classification.
-   **FR-015:** Clearly distinguish catalog items from user-created
    items.
-   **FR-016:** Source PDF checkmarks are source metadata only; they
    never set user completion state.

### 4.3 Catalog source traceability

-   **FR-017:** Preserve source page references and original text for
    traceability.
-   **FR-018:** Record source markers separately from user progress:
    -   `SA` means the item can/should be purchased in Saudi Arabia,
        according to the user's clarification.
    -   `H/B` has an unknown meaning and must remain unresolved until
        clarified.
    -   `⬅️` has an unknown meaning and must remain unresolved until
        clarified.
    -   Source checkmarks are not user completion indicators.
-   **FR-019:** Put ambiguous OCR text in a review queue. Do not invent
    translations or infer meanings.
-   **FR-020:** Merge duplicates only when they clearly refer to the
    same item; retain all source page references.
-   **FR-021:** Document removed, merged, or reclassified entries in a
    catalog review report. Do not silently remove important source
    items.
-   **FR-022:** Base requirement classifications on explicit source
    wording where possible; flag unclear classifications for review.
-   **FR-023:** Include catalog version metadata.

### 4.4 Progress dashboard

-   **FR-024:** Show overall preparation progress.
-   **FR-025:** Show category-level progress.
-   **FR-026:** Show completed and remaining counts.
-   **FR-027:** Calculate progress from applicable required catalog
    items and custom items marked required.
-   **FR-028:** Optional items do not affect the progress denominator.
-   **FR-029:** Conditional items do not count unless the user elects to
    treat them as required.
-   **FR-030:** A category with no applicable required items displays
    "N/A", not 100%.

**Progress formula:**

`Overall progress = completed applicable required items / total applicable required items × 100`

Show counts alongside percentages.

### 4.5 Sharing

-   **FR-031:** Allow the user to create a shareable, read-only progress
    summary.
-   **FR-032:** The shared summary contains only the display name,
    overall progress, category-level progress, completed count,
    remaining count, and necessary version/branding metadata.
-   **FR-033:** Do not include item-level checklist details, custom item
    names, or private notes.
-   **FR-034:** Shared pages are read-only and include a call to action
    to start a personal tracker.
-   **FR-035:** A share link is a snapshot at creation time; it does not
    update automatically.
-   **FR-036:** Validate and version the share payload before rendering.
-   **FR-037:** Create share data only after an explicit user action.

**Implementation note:** A versioned, compact Base64URL-encoded JSON
snapshot in the URL hash is a possible backend-free implementation.
Validate payload shape and size; treat URL content as untrusted input.

### 4.6 Export and print

-   **FR-038:** Allow dashboard export as PNG.
-   **FR-039:** Allow checklist printing/saving as A4 PDF through
    browser print.
-   **FR-040:** Allow dashboard printing/saving as PDF.
-   **FR-041:** Hide navigation, interactive controls, and screen-only
    elements in print mode.
-   **FR-042:** Use A4 portrait by default and manage page breaks to
    avoid splitting item rows where practical.
-   **FR-043:** Verify Bengali, English, and Arabic text rendering;
    behavior may vary by browser and font support.

### 4.7 Backup and restore

-   **FR-044:** Allow personal data export as JSON.
-   **FR-045:** Allow restore from a previously exported JSON backup.
-   **FR-046:** Validate format, schema version, and data types before
    changing stored data.
-   **FR-047:** Ask for confirmation before replacing existing data.
-   **FR-048:** Reject invalid or unsupported backups with a clear
    error.
-   **FR-049:** Do not duplicate the static catalog inside personal
    backups.
-   **FR-050:** Support older backup versions through explicit migration
    logic where implemented.

### 4.8 Language and direction

-   **FR-051:** Support Bengali (`bn`), English (`en`), and Arabic
    (`ar`).
-   **FR-052:** Bengali and English use LTR layout.
-   **FR-053:** Arabic uses RTL layout.
-   **FR-054:** Use logical CSS properties where practical for RTL
    adaptation.
-   **FR-055:** Persist language preference locally.
-   **FR-056:** Detect missing translations during development/testing;
    do not expose raw translation keys in production.

### 4.9 Theme, responsiveness, accessibility

-   **FR-057:** Support Light, Dark, and System themes.
-   **FR-058:** Persist theme preference locally.
-   **FR-059:** Use a mobile-first responsive layout.
-   **FR-060:** Use a modern, minimal, neutral visual system with
    restrained primary and completion colors.
-   **FR-061:** Provide accessible labels and visible keyboard focus
    states.

### 4.10 Developer page

-   **FR-062:** Provide a separate `/developer` page.
-   **FR-063:** Display supplied developer information:
    -   Name: Md. Sabbir Hossen
    -   Role: Junior MERN Stack Developer
    -   Portfolio: `https://msabbirhossen.github.io`
    -   GitHub: `https://github.com/MSabbirHossen`
    -   LinkedIn: `https://www.linkedin.com/in/sabb1rhossen/`
-   **FR-064:** Do not invent an email address, phone number, or other
    contact detail.

## 5. Catalog Information Architecture

Proposed application categories:

  -----------------------------------------------------------------------
  Category ID       English           Bengali           Arabic
  ----------------- ----------------- ----------------- -----------------
  `essentials`      Essentials        প্রয়োজনীয় জিনিস    الأساسيات

  `documents`       Documents         কাগজপত্র           الوثائق

  `books`           Books             বইপত্র             الكتب

  `clothing`        Clothing          পোশাক-পরিচ্ছদ      الملابس

  `stationery`      Stationery        পড়াশোনার সামগ্রী   الأدوات الدراسية

  `electronics`     Electronics       ইলেকট্রনিকস        الإلكترونيات

  `food`            Food & Spices     খাবার ও মসলাপাতি  الطعام والتوابل

  `household`       Household &       ঘরোয়া সামগ্রী ও    الأدوات المنزلية
                    Personal Care     ব্যক্তিগত পরিচর্যা   والعناية الشخصية

  `medicine`        Medical Supplies  ঔষধপত্র ও প্রাথমিক  المستلزمات الطبية
                                      চিকিৎসা           
  -----------------------------------------------------------------------

This is a proposed application taxonomy, not a claim that the source PDF
uses these exact category names. Item categorization and translations
require review.

### 5.1 Proposed catalog item schema

``` ts
type Language = "bn" | "en" | "ar";
type Requirement = "required" | "optional" | "conditional";
type PurchaseLocation =
  | "before-travel"
  | "saudi-arabia"
  | "either"
  | "undetermined";

interface CatalogItem {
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

This is a proposed implementation contract. Uncertain source text and
translations must be reviewed before being marked verified.

### 5.2 Known source-review items

Examples requiring review include the garbled first `SA`-marked entry on
page 1; the attested nikahnama wording; "মাহি এক্সচেঞ্জ"; "মিসবাহ";
"লেজার"; unclear notebook/diary entries; isabgol and turmeric
quantities; "ম্যাগি মসলা ৩ ডজন"; sugar and salt units; "মেরিন"; and the
vegetable-cutting-board wording.

Keep these in a review queue. Do not invent English or Arabic
translations.

### 5.3 Medical and baggage notes

The medicine section is a record of source-list items, not medical
advice. Label it informational; provide no dosage or treatment
recommendations; encourage consultation with a qualified doctor or
pharmacist.

The PDF advises that liquids (such as oil and honey) and sharp objects
(such as knives and blades) should not be kept in hand luggage and
should instead go in checked baggage. Preserve this only as a
source-attributed note, not a universal/current rule. Advise users to
check current airline, airport, and route requirements.

## 6. Technical Requirements and Architecture

### 6.1 Proposed stack

  Area              Technology
  ----------------- ---------------------------------
  UI                React
  Language          TypeScript
  Build             Vite
  Styling           Tailwind CSS
  Routing           React Router
  Icons             Lucide React
  Localization      i18next / react-i18next
  Persistence       Browser localStorage
  Image export      html-to-image
  PDF               CSS print / browser Save as PDF
  Testing           Vitest + React Testing Library
  Linting           ESLint
  Formatting        Prettier
  Version control   Git + GitHub

No backend, hosted database, or API is required for the initial release.

### 6.2 Proposed routes

  Route             Purpose
  ----------------- --------------------------
  `/`               Onboarding or dashboard
  `/checklist`      Main checklist
  `/share/:token`   Read-only shared summary
  `/developer`      Developer profile
  `*`               Not-found page

The share route may use URL hash payloads while retaining a readable
route.

### 6.3 Proposed source structure

``` text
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

Recommended documentation files: `docs/PRD.md`,
`docs/CATALOG-REVIEW.md`, `docs/TECHNICAL-DESIGN.md`, and
`docs/RELEASE-CHECKLIST.md`.

### 6.4 Suggested local data model

``` ts
interface UserPreferences {
  language: "bn" | "en" | "ar";
  theme: "light" | "dark" | "system";
}

interface UserChecklistItemState {
  itemId: string;
  completed: boolean;
  requirementOverride?: "required" | "optional" | "conditional";
}

interface CustomChecklistItem {
  id: string;
  categoryId: string;
  name: string;
  completed: boolean;
  requirement: "required" | "optional" | "conditional";
  createdAt: string;
  updatedAt: string;
}

interface UserData {
  schemaVersion: number;
  displayName: string;
  preferences: UserPreferences;
  checklistState: UserChecklistItemState[];
  customItems: CustomChecklistItem[];
  updatedAt: string;
}
```

The implementation may refine this model but must retain schema
versioning and keep catalog metadata separate from personal progress.

### 6.5 Local storage considerations

-   Persist changes safely and promptly.
-   Handle malformed or unavailable localStorage gracefully.
-   Do not store secrets or sensitive identity information.
-   Explain that clearing browser/site data may erase progress.
-   Explain that local data does not synchronize across devices.
-   Encourage periodic JSON backup.
-   Treat imported backup files as untrusted input.

## 7. UX and Visual Design

### Design direction

-   Modern, minimal, calm, and practical.
-   Neutral slate/gray foundation.
-   Restrained blue for primary actions.
-   Muted green for completed states.
-   Avoid overly bright or decorative colors.
-   Clear typography and spacing.
-   Strong mobile usability.

### Dashboard

Prioritize the student's display name, overall progress,
completed/remaining counts, category progress, a clear
continue-checklist action, and secondary share/export actions.

### Checklist

Provide category navigation/sections, completion controls, clear
required/optional/conditional labels, custom item creation, and useful
empty/completion states. Add search/filter if catalog size makes it
useful.

### Accessibility

-   Keyboard-operable controls and visible focus.
-   Sufficient text/background contrast.
-   Semantic headings and landmarks.
-   Accessible names for icon-only buttons.
-   Respect reduced-motion preferences.
-   Correct document language and text direction.
-   Test complete RTL flows rather than relying only on `dir="rtl"`.

## 8. Non-Functional Requirements

-   **NFR-001 Performance:** Load quickly on typical mobile connections;
    avoid unnecessary dependencies.
-   **NFR-002 Responsiveness:** Core tasks work on small screens without
    horizontal scrolling.
-   **NFR-003 Privacy:** No personal checklist data is sent to a backend
    in v1.
-   **NFR-004 Reliability:** Persistence, backup, and restore handle
    malformed data safely.
-   **NFR-005 Data integrity:** Stable IDs and schema versions protect
    progress during catalog updates.
-   **NFR-006 Security:** Validate/sanitize imported backups and share
    payloads; treat them as untrusted.
-   **NFR-007 Accessibility:** Follow practical WCAG 2.2 AA-oriented
    practices where feasible.
-   **NFR-008 Browser support:** Support current major browsers; test
    export behavior separately.
-   **NFR-009 Maintainability:** Separate catalog, UI, storage, export,
    and sharing logic.
-   **NFR-010 Localization:** Avoid hardcoded user-facing strings in
    components.

## 9. Acceptance Criteria

The release is acceptable when:

1.  A user can start without an account.
2.  A new checklist begins at 0%.
3.  The user can enter and edit their display name.
4.  The catalog is navigable by category.
5.  Items can be marked and unmarked.
6.  Optional items do not affect progress by default.
7.  Conditional items are excluded unless explicitly treated as
    required.
8.  Custom items can be created, edited, and deleted.
9.  Overall and category progress are accurate.
10. Categories with no applicable required items show N/A.
11. Data persists after refresh in the same browser.
12. Bengali, English, and Arabic interfaces work.
13. Arabic layout is RTL and usable.
14. Light, Dark, and System themes work.
15. Shared links expose only approved summary fields.
16. Shared pages are read-only and offer a start-own-tracker action.
17. PNG dashboard export works in supported browsers.
18. A4 checklist and dashboard can be printed/saved as PDF.
19. JSON backup can be exported and restored.
20. Invalid backup files are safely rejected.
21. Catalog changes do not silently erase user progress.
22. Developer page displays only supplied information.
23. Medical and baggage notes are appropriately qualified.
24. Core functionality requires no backend or account service.

## 10. Testing Strategy

### Unit tests

-   Progress calculation and required/optional/conditional behavior.
-   Category progress and N/A behavior.
-   Catalog ID uniqueness and schema validation.
-   Share payload encoding/decoding/validation.
-   Backup validation and migration.
-   Local storage read/write error handling.

### Component and integration tests

-   Onboarding.
-   Checklist completion and persistence.
-   Custom item lifecycle.
-   Language and theme switching.
-   Shared summary visibility and read-only behavior.
-   Backup/restore confirmation.
-   Print mode layout.

### Manual QA

Test small Android and desktop viewports; Bengali, English, and Arabic
rendering; RTL navigation; all themes; refresh persistence; invalid
backups; long names and labels; and PNG/PDF export in target browsers.

## 11. Delivery Roadmap

  --------------------------------------------------------------------------
  Phase                   Deliverables               Exit criteria
  ----------------------- -------------------------- -----------------------
  1\. Foundation          Vite, React, TypeScript,   App runs and builds
                          Tailwind, routing,         
                          lint/test setup            

  2\. Catalog engineering Source review, JSON        Catalog validates;
                          catalog, translations,     unclear entries remain
                          schema tests, review       flagged
                          report                     

  3\. Core tracker        Onboarding, checklist,     User tracks preparation
                          custom items, local        locally
                          persistence                

  4\. Dashboard & sharing Progress summaries and     Accurate progress; no
                          read-only share snapshot   item-level data leak

  5\. Export & backup     PNG, print/PDF, JSON       Export and restore pass
                          export/restore             QA

  6\. Localization &      Arabic RTL, themes,        Languages and themes
  polish                  responsive/accessibility   pass QA
                          work                       

  7\. Release             Production build,          Acceptance criteria
                          regression testing,        pass
                          deployment                 
  --------------------------------------------------------------------------

## 12. Risks, Constraints, and Mitigations

  -------------------------------------------------------------------------
  Risk / constraint         Impact                  Mitigation
  ------------------------- ----------------------- -----------------------
  OCR-corrupted source text Incorrect labels        Review queue; do not
                                                    guess

  Unknown `H/B` and arrow   Incorrect               Preserve as unknown
  markers                   interpretation          until clarified

  Duplicate entries         Confusing checklist     Merge only clear
                                                    duplicates; retain
                                                    source references

  Local-only storage        No cross-device sync;   Explain limitation;
                            browser data can be     provide backup
                            cleared                 

  URL-based sharing         Payload can be edited   Version and validate
                            or malformed            payload

  Arabic RTL                Misaligned layout/icons Test full RTL flows

  Browser PDF differences   Inconsistent print      Test target browsers
                            output                  

  Medical list              Could be mistaken for   Add informational
                            advice                  disclaimer

  Baggage note may be       Travel inconvenience    Attribute to PDF;
  outdated/route-specific                           advise checking current
                                                    rules
  -------------------------------------------------------------------------

## 13. Privacy and Analytics

The initial release does not require analytics. Any future analytics
must be optional, disclosed, and privacy-reviewed. No checklist content,
display name, or custom item data shall be transmitted to third parties
by the initial application.

## 14. Open Questions

1.  What do the source markers `H/B` and `⬅️` mean?
2.  What are the correct readings of OCR-unclear entries?
3.  Which ambiguous quantities and units were intended?
4.  Can users override catalog requirement classifications, or only add
    per-user overrides?
5.  Should the share summary offer a hide-name option?
6.  Which deployment target is preferred: GitHub Pages or Vercel?

These questions do not block project setup. Catalog ambiguities must be
resolved or visibly flagged before the catalog is described as fully
verified.

## 15. Established Project Decisions

-   Project name: **Madinah Prep**.
-   Tagline: **Your journey to Madinah, organized.**
-   Frontend-only, local-first application.
-   No backend, API, login, or account.
-   User enters their name as free text.
-   Bengali, English, and Arabic; Arabic uses RTL.
-   Light, Dark, and System themes.
-   Users can add custom checklist items.
-   Optional items are excluded from progress.
-   Shared links contain summary information only, not item-level
    details.
-   Shared progress is a read-only snapshot.
-   JSON backup and restore are included.
-   Important source items must not be silently removed.
-   Clear duplicates may be consolidated with source traceability.
-   Ambiguous source text must be flagged, not guessed.
-   PDF checkmarks must not prepopulate user completion.
-   Developer profile uses only supplied information.

## 16. Definition of Done

Madinah Prep v1.0 is complete when all acceptance criteria pass; catalog
review status is documented; unresolved entries are not falsely
presented as verified; new users start with no completed items;
persistence, backup, restore, and sharing are tested; Bengali, English,
Arabic and RTL are usable; exports are tested; the production build
succeeds; and documentation explains local-only storage and its
limitations.
