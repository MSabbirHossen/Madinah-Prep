# Madinah Prep — Release Checklist

**Target Release:** v1.0  
**Reference PRD:** [PRD.md](./PRD.md)  
**Catalog Report:** [CATALOG-REVIEW.md](./CATALOG-REVIEW.md)  

---

## 1. Automated Verification Gates

All checks passed after the final code edit:

- [x] **TypeScript**: `tsc -b` (`npm run typecheck`) passes with zero errors.
- [x] **ESLint**: `npm run lint` passes with zero errors.
- [x] **Prettier**: `npm run format:check` passes cleanly.
- [x] **Unit & Integration Tests**: Full Vitest + React Testing Library suite (`12` test files, `43` tests) passes with zero skipped or relaxed assertions.
- [x] **i18n Parity**: Verified identical non-empty keys across `bn.json`, `en.json`, and `ar.json` plus production missing-key fallback.
- [x] **Catalog Validation**: All 132 catalog IDs are unique, schema validates, and 17 unresolved entries remain `verificationStatus: "needs-review"`.
- [x] **Production Build**: `npm run build` (`tsc -b && vite build`) succeeds cleanly (`dist/` generated).

---

## 2. Acceptance Criteria Verification (PRD Section 9)

- [x] **AC-01**: User can start and use the app without an account or login.
- [x] **AC-02**: New user checklist begins at **0%** completion (PDF checkmarks never pre-check items).
- [x] **AC-03**: User can enter a free-text display name during onboarding and edit it later.
- [x] **AC-04**: Catalog is navigable by category.
- [x] **AC-05**: Checklist items can be marked complete and incomplete.
- [x] **AC-06**: Optional items are excluded from progress calculations by default.
- [x] **AC-07**: Conditional items are excluded unless the user explicitly treats them as required.
- [x] **AC-08**: Custom items can be created, edited, and deleted, and are visually distinct from catalog items.
- [x] **AC-09**: Overall and category progress percentages and counts are accurate.
- [x] **AC-10**: Categories with zero applicable required items display `N/A`, never `100%`.
- [x] **AC-11**: User data and preferences persist across page refresh in the same browser (`localStorage`).
- [x] **AC-12**: Bengali (`bn`), English (`en`), and Arabic (`ar`) interfaces and catalog labels work properly.
- [x] **AC-13**: Arabic layout switches to `dir="rtl"` and all navigation/controls remain usable.
- [x] **AC-14**: Light, Dark, and System themes work and persist locally.
- [x] **AC-15**: Shared progress links expose only approved summary fields (no item-level details, custom item names, or notes).
- [x] **AC-16**: Shared pages (`/share/:token`) are read-only and include a CTA to start a personal tracker.
- [ ] **AC-17**: PNG dashboard export succeeds in supported target browsers *(service & UI button tested with mocked `html-to-image`; live browser rendering verification pending Manual QA)*.
- [ ] **AC-18**: A4 portrait checklist and dashboard print / Save as PDF views render cleanly without nav/interactive controls *(print CSS & `window.print()` wired; visual PDF verification in target browsers pending Manual QA)*.
- [x] **AC-19**: JSON backup can be exported (without duplicating static catalog) and restored with confirmation.
- [x] **AC-20**: Invalid, malformed, or unsupported backup files and share payloads are safely rejected with clear errors.
- [x] **AC-21**: Catalog updates do not silently erase existing user progress for stable IDs.
- [x] **AC-22**: Developer page (`/developer`) displays **only** the supplied developer details (no invented email, phone, or extra links).
- [x] **AC-23**: Medical supplies disclaimer and source-attributed baggage note are clearly displayed and appropriately qualified.
- [x] **AC-24**: Core functionality operates 100% locally with no backend or account service.

---

## 3. Manual QA Matrix (PRD Section 10)

> Pending live browser/device QA sign-off on target mobile and desktop environments:

### 3.1 Viewports & Responsiveness
- [ ] Small Android viewport (e.g., 360px width): zero horizontal scrolling on `/`, `/checklist`, `/share/:token`, `/developer`.
- [ ] Tablet and Desktop viewports: clean responsive grid/layout and readable typography.
- [ ] Long display names and long item labels wrap cleanly without breaking cards or buttons.

### 3.2 Localization, RTL, Themes & Accessibility
- [ ] Bengali (`bn`), English (`en`), and Arabic (`ar`) text rendering verified (no clipped glyphs or raw translation keys).
- [ ] Full Arabic RTL user journey tested (onboarding -> checklist -> custom item -> dashboard -> share -> backup -> developer page).
- [ ] Light, Dark, and System theme contrast, focus rings, and completion indicators verified.
- [ ] Keyboard-only navigation, visible focus states, icon-button accessible names, and `prefers-reduced-motion` behavior verified (`NFR-007`).

### 3.3 Persistence, Backup, Share & Export
- [ ] Refresh browser on `/`, `/checklist`, and `/developer` — state remains intact.
- [ ] Import valid backup -> confirmation dialog appears -> state restores accurately.
- [ ] Import malformed JSON / wrong schema / oversized file -> rejected safely without data loss.
- [ ] Tamper with share URL hash/token -> safe error message shown without crashing.
- [ ] Export dashboard PNG in target browsers and verify text readability in `bn`, `en`, and `ar`.
- [ ] Print / Save as PDF (A4 portrait) for both checklist and dashboard; verify hidden controls and clean page breaks.

---

## 4. Documentation & Compliance Sign-Off (PRD Section 16)

- [x] [CATALOG-REVIEW.md](./CATALOG-REVIEW.md) is up to date; unresolved entries (`H/B`, `H`, `B`, `⬅️`, and 17 `needs-review` items) are documented and not falsely presented as verified.
- [x] User-facing UI and documentation clearly explain that data is stored locally in the browser, does not sync across devices, can be lost if site data is cleared, and should be backed up periodically via JSON export.
- [x] [README.md](../README.md) accurately documents local setup, scripts, static deployment configuration, and privacy/local-storage limitations.
