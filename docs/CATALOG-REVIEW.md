# Madinah Prep — Catalog Review Report

**Source Document:** `মদিনা-বাজার.pdf`  
**Reference PRD:** [PRD.md](./PRD.md)  
**Catalog Status:** Pending Phase 2 extraction and review  

> [!IMPORTANT]
> The source PDF (`মদিনা-বাজার.pdf`) is an unverified starting checklist, not an authoritative claim that every listed item is mandatory or accurate for every incoming student. Unresolved entries must never be presented as verified.

---

## 1. Review Principles & Traceability Rules

1. **Zero Pre-Checked User Progress (`FR-004`, `FR-016`)**: Checkmarks printed or annotated in the source PDF are historical source metadata only and must never pre-check any item for a user.
2. **Preserve Source References (`FR-017`)**: Every catalog item must retain source page numbers (`source.page`), original text (`source.originalText`), and original markers (`source.originalMarkers`).
3. **Do Not Guess or Invent (`FR-019`, Section 5.2)**: Garbled OCR text, unclear quantities/units, and unknown symbols must remain flagged (`verificationStatus: "needs-review"`) until clarified. Do not fabricate English or Arabic translations.
4. **Traceable Duplicate Merging (`FR-020`, `FR-021`)**: Consolidate duplicates only when they unambiguously refer to the exact same item, retaining all source page references. Never silently remove important source items.
5. **Requirement Classification (`FR-022`)**: Base `required`, `optional`, and `conditional` classifications on explicit source wording where available; flag ambiguous classifications for review.
6. **Catalog Versioning (`FR-023`)**: Record catalog schema and content version in `src/data/catalog/catalog-meta.json`.

---

## 2. Source Marker Legend

| Marker | Meaning / Treatment | Resolution Status |
| :--- | :--- | :--- |
| `SA` | Item can/should be purchased in Saudi Arabia (`purchaseLocation: "saudi-arabia"`) | Clarified by user |
| `H/B` | Unknown meaning — preserve verbatim in `originalMarkers` | **Unresolved** |
| `⬅️` | Unknown meaning — preserve verbatim in `originalMarkers` | **Unresolved** |
| PDF Checkmarks | Source document metadata only; never treated as user completion | Clarified (`FR-016`) |

---

## 3. Proposed Application Category Taxonomy

Taxonomy defined in [PRD.md](./PRD.md#L240-L270) (requires review against final extracted items):

| Category ID | English | Bengali | Arabic |
| :--- | :--- | :--- | :--- |
| `essentials` | Essentials | প্রয়োজনীয় জিনিস | الأساسيات |
| `documents` | Documents | কাগজপত্র | الوثائق |
| `books` | Books | বইপত্র | الكتب |
| `clothing` | Clothing | পোশাক-পরিচ্ছদ | الملابس |
| `stationery` | Stationery | পড়াশোনার সামগ্রী | الأدوات الدراسية |
| `electronics` | Electronics | ইলেকট্রনিকস | الإلكترونيات |
| `food` | Food & Spices | খাবার ও মসলাপাতি | الطعام والتوابل |
| `household` | Household & Personal Care | ঘরোয়া সামগ্রী ও ব্যক্তিগত পরিচর্যা | الأدوات المنزلية والعناية الشخصية |
| `medicine` | Medical Supplies | ঔষধপত্র ও প্রাথমিক চিকিৎসা | المستلزمات الطبية |

---

## 4. Known Source-Review Queue

Entries flagged in Section 5.2 of [PRD.md](./PRD.md#L304-L313) that require manual verification before marking `verificationStatus: "verified"`:

| Queue ID | Source Excerpt / Topic | Category (Tentative) | Ambiguity / Issue | Resolution Status |
| :--- | :--- | :--- | :--- | :--- |
| `REV-001` | First `SA`-marked entry on page 1 | Pending | Garbled OCR text | `needs-review` |
| `REV-002` | Attested nikahnama wording | `documents` | Exact wording/requirement clarification needed | `needs-review` |
| `REV-003` | `মাহি এক্সচেঞ্জ` | Pending | Unclear item/service reference | `needs-review` |
| `REV-004` | `মিসবাহ` | Pending | Ambiguous item meaning | `needs-review` |
| `REV-005` | `লেজার` | Pending | Ambiguous OCR/term meaning | `needs-review` |
| `REV-006` | Unclear notebook/diary entries | `stationery` | Distinguishing/merging unclear entries | `needs-review` |
| `REV-007` | Isabgol and turmeric quantities | `food` / `medicine` | Ambiguous quantities/units | `needs-review` |
| `REV-008` | `ম্যাগি মসলা ৩ ডজন` | `food` | Quantity/unit and phrasing review | `needs-review` |
| `REV-009` | Sugar and salt units | `food` | Unclear units | `needs-review` |
| `REV-010` | `মেরিন` | Pending | Ambiguous OCR/product term | `needs-review` |
| `REV-011` | Vegetable-cutting-board wording | `household` | Wording/translation verification needed | `needs-review` |

---

## 5. Content Qualification Notes (Section 5.3)

- **Medical Supplies (`medicine`)**:
  - Must be labeled strictly as an informational record of items from the source checklist, **not** medical advice.
  - Provide no dosage or treatment recommendations; advise users to consult a qualified doctor or pharmacist.
- **Baggage & Carry-On Restrictions**:
  - Source advice regarding liquids (e.g., oil, honey) and sharp objects (e.g., knives, blades) in checked luggage vs. hand luggage must be presented only as a source-attributed note, never as a universal/current regulation.
  - Explicitly advise users to verify current airline, airport, and route rules.

---

## 6. Change Log (Merged, Reclassified & Removed Entries)

Record all Phase 2+ catalog curation decisions below so no source item is altered silently.

### 6.1 Merged Duplicates
| Target Item ID | Merged Source Pages | Original Texts Retained | Rationale |
| :--- | :--- | :--- | :--- |
| *Pending Phase 2* | — | — | — |

### 6.2 Reclassified Items
| Item ID | Previous Requirement | New Requirement | Basis / Source Wording |
| :--- | :--- | :--- | :--- |
| *Pending Phase 2* | — | — | — |

### 6.3 Removed / Deactivated Entries (`active: false`)
| Item ID | Source Page(s) | Original Text | Reason for Deactivation |
| :--- | :--- | :--- | :--- |
| *Pending Phase 2* | — | — | — |
