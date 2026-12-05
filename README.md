# Madinah Prep

**Your journey to Madinah, organized.**

Madinah Prep is a responsive, multilingual, local-first preparation tracker for students preparing to travel to Madinah, particularly incoming students of the Islamic University of Madinah.

---

## Features

- **No Account Required**: Start immediately without registration, login, or a backend server.
- **Zero Pre-Checked Progress**: Every new user starts at **0%** completion regardless of checkmarks in the source PDF (`মদিনা-বাজার.pdf`).
- **Audited Catalog with Source Traceability**: Includes 136 curated items (`102` required, `31` conditional, `3` optional) across 9 categories with `SA` (purchase in Saudi Arabia) indicators, preserved unresolved markers (`H/B`, `H`, `B`), and explicit `needs-review` flags for ambiguous entries.
- **Cooking-Aware Conditional Items**: Cooking appliances, grains, spices, oil, and cookware are marked `conditional` with localized notes (*"If you don't cook, this is unnecessary."*) and can be opted into progress math (`Count as required`) in one click.
- **Click-Anywhere Cards & Sticky Filters**: Toggle any catalog or personal checklist card by clicking anywhere on the card, and filter effortlessly from a sticky scrollable sidebar (`search`, `requirement`, `status`, `purchase location`, and `category`).
- **Custom Preparation Items**: Add, edit, delete, and complete personal checklist items visually distinguished from catalog entries.
- **Accurate Progress Calculation**: Optional items and non-opted-in conditional items are excluded from progress denominators; categories with zero applicable required items display `N/A`.
- **Multilingual & RTL-First**: Supports **English (`en`)**, **Bengali (`bn`)**, and **Arabic (`ar` with RTL layout)** with paired editorial display and crisp UI typography (`Plus Jakarta Sans`, `Playfair Display`, `Tiro Bangla`, `Noto Naskh Arabic`).
- **Themes & Accessibility**: Supports **Light**, **Dark**, and **System** themes, keyboard navigation, skip links, visible focus rings, and `prefers-reduced-motion`.
- **Privacy-Safe Share Links**: Generate read-only summary snapshots containing only display name, overall progress, and category progress—never individual items or custom notes.
- **Export, Print & Backup**: Export the dashboard as a PNG image (`html-to-image`), print or save compact high-contrast A4 portrait PDFs (with repeating developer info and a scannable QR code footer), export/restore validated JSON backups, and reset checklist completion in one click with confirmation (**Reset Progress** in `/settings`).

---

## Local-Only Storage & Privacy Limitations

- **Browser-Local Persistence**: All checklist progress, custom items, display name, and preferences are stored locally in browser `localStorage` (`madinah-prep:user-data:v1`).
- **No Cloud Sync**: Data does not synchronize automatically across devices or browsers.
- **Data Clearing Risk**: Clearing browser or site data will erase your local progress. Use **Export JSON Backup** periodically to keep a portable backup file.
- **Medical & Baggage Notices**: The medical supplies section is an informational record from the source checklist only (consult a qualified doctor or pharmacist). Baggage notes regarding liquids and sharp objects are source-attributed reminders; always check current airline, airport, and route rules.

---

## Tech Stack

- **UI & Build**: React 19, TypeScript, Vite, Tailwind CSS v4, React Router, Lucide React
- **Localization**: `i18next`, `react-i18next`
- **Export, QR & Testing**: `html-to-image`, `qrcode`, Vitest, React Testing Library, `jsdom`
- **Code Quality**: ESLint, Prettier

---

## Local Development

### Prerequisites
- Node.js `>= 20` and npm

### Setup & Scripts
```bash
npm install
npm run dev           # Start Vite dev server
npm run typecheck     # Run TypeScript compiler checks
npm run lint          # Run ESLint
npm run format:check  # Check Prettier formatting
npm run format        # Auto-format files with Prettier
npm test              # Run Vitest unit & integration suite
npm run build           # Typecheck and build production bundle to dist/ (root / base)
npm run build:gh-pages  # Typecheck and build for GitHub Pages (/Madinah-Prep/ base)
npm run preview         # Preview the production dist/ build locally
```

---

## Deployment (Vercel & GitHub Pages)

Madinah Prep is pre-configured for both **Vercel** and **GitHub Pages**:

- **Vercel** ([vercel.json](vercel.json)): Automatically runs `npm run build`, serves `dist/`, and rewrites all React Router routes (`/checklist`, `/settings`, `/share/:token`, `/developer`) to `/index.html`.
- **GitHub Pages** ([.github/workflows/deploy-pages.yml](.github/workflows/deploy-pages.yml)): Runs typecheck, lint, formatting, and Vitest tests on pushes to `main`, builds with `--base=/<repo-name>/`, copies `dist/index.html` to `dist/404.html` for direct subroute fallback, and deploys via GitHub Actions. In GitHub repository **Settings → Pages**, set **Source** to **GitHub Actions**.
- **Share URLs**: Share snapshots use `import.meta.env.BASE_URL` plus URL hash payloads (`/share/snapshot#<token>`), working cleanly on both root domains and repository subpaths without sending snapshot data to a server.

---

## Project Documentation

- [Product Requirements Document](docs/PRD.md)
- [Technical Design](docs/TECHNICAL-DESIGN.md)
- [Catalog Review Report](docs/CATALOG-REVIEW.md)
- [Release Checklist](docs/RELEASE-CHECKLIST.md)

---

## Developer

- **Name**: Md. Sabbir Hossen
- **Role**: Full-Stack Web Developer (MERN) · CS Student, Islamic University of Madinah
- **Location**: Madinah, Saudi Arabia (Originally from Dinajpur, Bangladesh)
- **Portfolio**: https://msabbirhossen.github.io
- **GitHub**: https://github.com/MSabbirHossen
- **LinkedIn**: https://www.linkedin.com/in/sabb1rhossen/
