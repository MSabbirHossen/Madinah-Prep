# Madinah Prep — Release Checklist

**Target Release:** v1.0  
**Reference PRD:** [PRD.md](./PRD.md)  
**Catalog Report:** [CATALOG-REVIEW.md](./CATALOG-REVIEW.md)  

---

## 1. Automated Verification Gates

All checks must pass after the final code edit before release tagging:

- [ ] **TypeScript**: `tsc --noEmit` passes with zero errors.
- [ ] **ESLint**: Lint check passes with zero errors.
- [ ] **Prettier**: Formatting check passes cleanly.
- [ ] **Unit & Integration Tests**: Full Vitest + React Testing Library suite passes with zero skipped or relaxed assertions.
- [ ] **i18n Parity**: No missing translation keys across `bn.json`, `en.json`, and `ar.json`.
- [ ] **Catalog Validation**: All catalog IDs are unique, schema validates, and unresolved entries remain `verificationStatus: "needs-review"`.
- [ ] **Production Build**: `vite build` succeeds cleanly and bundle preview loads without console errors.

---

## 2. Acceptance Criteria Verification (PRD Section 9)

- [ ] **AC-01**: User can start and use the app without an account or login.
- [ ] **AC-02**: New user checklist begins at **0%** completion (PDF checkmarks never pre-check items).
- [ ] **AC-03**: User can enter a free-text display name during onboarding and edit it later.
- [ ] **AC-04**: Catalog is navigable by category.
- [ ] **AC-05**: Checklist items can be marked complete and incomplete.
- [ ] **AC-06**: Optional items are excluded from progress calculations by default.
- [ ] **AC-07**: Conditional items are excluded unless the user explicitly treats them as required.
- [ ] **AC-08**: Custom items can be created, edited, and deleted, and are visually distinct from catalog items.
- [ ] **AC-09**: Overall and category progress percentages and counts are accurate.
- [ ] **AC-10**: Categories with zero applicable required items display `N/A`, never `100%`.
- [ ] **AC-11**: User data and preferences persist across page refresh in the same browser.
- [ ] **AC-12**: Bengali (`bn`), English (`en`), and Arabic (`ar`) interfaces and catalog labels work properly.
- [ ] **AC-13**: Arabic layout switches to `dir="rtl"` and all navigation/controls remain usable.
- [ ] **AC-14**: Light, Dark, and System themes work and persist locally.
- [ ] **AC-15**: Shared progress links expose only approved summary fields (no item-level details, custom item names, or notes).
- [ ] **AC-16**: Shared pages (`/share/:token`) are read-only and include a CTA to start a personal tracker.
- [ ] **AC-17**: PNG dashboard export succeeds in supported target browsers.
- [ ] **AC-18**: A4 portrait checklist and dashboard print / Save as PDF views render cleanly without nav/interactive controls.
- [ ] **AC-19**: JSON backup can be exported (without duplicating static catalog) and restored with confirmation.
- [ ] **AC-20**: Invalid, malformed, or unsupported backup files and share payloads are safely rejected with clear errors.
- [ ] **AC-21**: Catalog updates do not silently erase existing user progress for stable IDs.
- [ ] **AC-22**: Developer page (`/developer`) displays **only** the supplied developer details (no invented email, phone, or extra links).
- [ ] **AC-23**: Medical supplies disclaimer and source-attributed baggage note are clearly displayed and appropriately qualified.
- [ ] **AC-24**: Core functionality operates 100% locally with no backend or account service.

---

## 3. Manual QA Matrix (PRD Section 10)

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

- [ ] [CATALOG-REVIEW.md](./CATALOG-REVIEW.md) is up to date; unresolved entries (`H/B`, `⬅️`, OCR-unclear items) are documented and not falsely presented as verified.
- [ ] User-facing documentation/UI clearly explains that data is stored locally in the browser, does not sync across devices, can be lost if site data is cleared, and should be backed up periodically via JSON export.
- [ ] `README.md` accurately documents local setup, scripts, deployment configuration, and privacy/local-storage limitations.
