# Git Commit Guidelines & Discipline

## Conventional Commits Structure
Every commit message must follow the Conventional Commits specification:
```
<type>(<scope>): <short summary in present tense>
```

Keep the subject line under 72 characters, use imperative/present tense (`add`, `fix`, `enforce`, not `added` or `fixes`), and omit a trailing period.

### Allowed Types
- `feat`: A new feature or user-facing functionality
- `fix`: A bug fix or correctness repair
- `refactor`: Code restructuring without changing external behavior
- `style`: Formatting, Tailwind/CSS layout, or RTL/theme styling adjustments
- `docs`: Documentation updates (`README.md`, PRD, catalog review report, release checklist)
- `test`: Adding, updating, or fixing Vitest / React Testing Library tests
- `chore`: Tooling, Vite/ESLint/Prettier config, dependency updates, or `.agents/` rules
- `perf`: Performance or bundle-size improvements
- `i18n`: Translation updates or locale key additions/fixes (`bn`, `en`, `ar`)

### Project Scopes
Use a concise scope matching the affected area of Madinah Prep:
- `setup`, `router`, `theme`, `layout`, `a11y`
- `catalog`, `onboarding`, `checklist`, `progress`, `dashboard`
- `storage`, `backup`, `sharing`, `export`, `print`
- `i18n`, `rtl`, `developer`, `docs`, `ci`, `rules`

### Examples
- `chore(setup): scaffold Vite React TypeScript and Tailwind CSS app`
- `feat(catalog): add versioned category and item JSON schemas`
- `fix(catalog): keep unresolved H/B markers flagged as needs-review`
- `feat(checklist): support adding and deleting custom preparation items`
- `fix(dashboard): render N/A when category has zero required items`
- `feat(sharing): encode and validate read-only Base64URL progress snapshot`
- `feat(backup): validate imported JSON schema before replacing local state`
- `style(rtl): replace physical margins with logical CSS properties for Arabic`
- `i18n(ar): add missing checklist filter and empty-state translations`
- `test(progress): verify optional and conditional exclusion rules`
- `docs(catalog): document merged duplicates in catalog review report`

## Commit Discipline Rules
1. **Atomic Commits**: Commit every logical change separately. Never bundle unrelated changes (e.g., catalog edits + UI styling + backup refactor) into a single giant commit.
2. **Pre-Commit Workflow**:
   - Make one small, focused logical change.
   - Run relevant checks (ESLint, Prettier formatting check, TypeScript typecheck, and affected Vitest tests; run `npm run build` for structural or release changes).
   - Inspect the diff (`git diff` / `git status`) to ensure no debug code, unused imports, hardcoded UI strings, or leaked sample data remain.
   - Stage only the intended files and commit with a descriptive Conventional Commit message.
   - Proceed to the next task.
3. **Roadmap & Phase Traceability**: Keep commits aligned with the delivery phases (Foundation, Catalog, Core Tracker, Dashboard & Sharing, Export & Backup, Localization & Polish, Release) so any contributor can trace progress directly from `git log`.
4. **Data & Secret Safety**: Never commit personal test backups, `.env` files with secrets, temporary screenshots, or unattributed catalog edits without updating source traceability metadata.
5. **Prohibited Commit Messages**: Never use vague, generic, or batch messages such as:
   - `update`, `changes`, `final`, `done`, `fix stuff`, `wip`, `phase complete`, `misc fixes`.
