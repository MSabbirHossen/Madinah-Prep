# Madinah Prep — Catalog Review Report

**Source Document:** `মদিনা-বাজার.pdf` (9 pages, visually inspected from page screenshots + OCR)  
**Reference PRD:** [PRD.md](./PRD.md)  
**Catalog Artifacts:** [categories.json](../src/data/catalog/categories.json), [items.json](../src/data/catalog/items.json), [catalog-meta.json](../src/data/catalog/catalog-meta.json)  
**Catalog Status:** Extracted & updated to `1.1.0` (`136` catalog items: `132` from the 138 source lines of `মদিনা-বাজার.pdf` plus `4` supplemental items from `gemini-code-1796368856140.json`); **17 items remain `needs-review`**  

> [!IMPORTANT]
> The source PDF (`মদিনা-বাজার.pdf`) is an unverified starting checklist, not an authoritative claim that every listed item is mandatory or accurate for every incoming student. Unresolved entries remain marked `needs-review` and must never be presented as verified.

---

## 1. Review Principles & Traceability Rules

1. **Zero Pre-Checked User Progress (`FR-004`, `FR-016`)**: Checkmarks (`✅`) in the source PDF are recorded only in `source.originalMarkers` and never pre-check any item for a user.
2. **Preserve Source References (`FR-017`)**: Every catalog item retains source page numbers (`source.page`), original text (`source.originalText`), and original markers (`source.originalMarkers`).
3. **Do Not Guess or Invent (`FR-019`, Section 5.2)**: Entries with unclear meaning (`মিসবাহ`, `মেরিল`, `তরকারি কাটার পাত`) or ambiguous units/quantities keep `verificationStatus: "needs-review"` and non-fabricated labels.
4. **Traceable Duplicate Merging (`FR-020`, `FR-021`)**: Only unambiguous duplicates across Page 1 and Page 5 were merged, retaining all page references and combined `originalText`.
5. **Requirement Classification (`FR-022`)**: Explicit qualifiers (`অবশ্যই`, `মাস্ট`, `অনেক জরুরি` -> `required`; `optional` -> `optional`; `প্রয়োজন হলে`, `প্রয়োজন মতো`, `প্রয়োজনে`, `কেনা লাগতে পারে`, `চশমাওয়ালাদের জন্য` -> `conditional`) are honored. Unqualified checklist items default to `required` pending further user review.
6. **Catalog Versioning (`FR-023`)**: Tracked in [catalog-meta.json](../src/data/catalog/catalog-meta.json) (`catalogVersion: "1.1.0"`).

---

## 2. Source Marker Legend

| Marker | Meaning / Treatment | Resolution Status |
| :--- | :--- | :--- |
| `SA` | Item can/should be purchased in Saudi Arabia (`purchaseLocation: "saudi-arabia"`) | Clarified by user |
| `H/B` | Unknown meaning — preserved verbatim in `originalMarkers` | **Unresolved** |
| `H` | Unknown meaning — preserved verbatim in `originalMarkers` | **Unresolved** |
| `B` | Unknown meaning — preserved verbatim in `originalMarkers` | **Unresolved** |
| `⬅️` | Unknown meaning — preserved verbatim in `originalMarkers` | **Unresolved** |
| `✅` | Source document metadata only; never treated as user completion | Clarified (`FR-016`) |

---

## 3. Application Category Taxonomy & Source Mapping

| Category ID | English | Bengali | Arabic | Item Count |
| :--- | :--- | :--- | :--- | :---: |
| `essentials` | Essentials | প্রয়োজনীয় জিনিস | الأساسيات | 8 |
| `documents` | Documents | কাগজপত্র | الوثائق | 5 |
| `books` | Books | বইপত্র | الكتب | 1 |
| `clothing` | Clothing | পোশাক-পরিচ্ছদ | الملابس | 23 |
| `stationery` | Stationery | পড়াশোনার সামগ্রী | الأدوات الدراسية | 17 |
| `electronics` | Electronics | ইলেকট্রনিকস | الإلكترونيات | 9 |
| `food` | Food & Spices | খাবার ও মসলাপাতি | الطعام والتوابل | 29 |
| `household` | Household & Personal Care | ঘরোয়া সামগ্রী ও ব্যক্তিগত পরিচর্যা | الأدوات المنزلية والعناية الشخصية | 35 |
| `medicine` | Medical Supplies | ঔষধপত্র ও প্রাথমিক চিকিৎসা | المستلزمات الطبية | 9 |

> **Mapping Note:** Four bedding items on PDF pages 2–3 (`গায়ে দেওয়ার কাঁথা`, `বিছানার চাদর`, `বালিশের কাভার`, `বালিশ`) and the insulated flask on PDF page 5 (`পানির ফ্লাস্ক`) were placed under `household` for clarity, while retaining their exact source page numbers.

---

## 4. Source-Review Queue & Screenshot OCR Corrections

### 4.1 OCR Errors Resolved via Page Screenshots
Visual inspection of the 9 PDF page screenshots resolved the following OCR corruptions from the text layer:

| Page | Corrupted OCR Text | Actual Screenshot Text | Resolution |
| :---: | :--- | :--- | :--- |
| 1 | `–েযািেি (নগল়ে নকনলে হলব) SA` | `–ল্যাপটপ (গিয়ে কিনতে হবে) SA` | Merged into `ele-laptop` (`verified`) |
| 1 | `–সাইলকে (ককনা োগলে িালর) SA` | `–সাইকেল (কেনা লাগতে পারে) SA` | Merged into `ess-bicycle` (`verified`) |
| 1 | `–মাহি এক্সকেঞ্জ ⬅️` | `–মানি এক্সচেঞ্জ ⬅` | Mapped to `ess-money-exchange` ("Money exchange"; kept `needs-review` due to `⬅️`) |
| 2 | `–কেজার⬅️` | `–ব্লেজার⬅` | Mapped to `clo-blazer` ("Blazer", `verified`) |
| 8 | `–কমনরে⬅️` | `–মেরিল⬅` | Recorded as `hh-meril`; kept `needs-review` (specific Meril product unclear) |

### 4.2 Remaining `needs-review` Items (13 Items)

| Item ID | Page | Source Text | Reason / Open Question | Status |
| :--- | :---: | :--- | :--- | :--- |
| `ess-money-exchange` | 1 | `–মানি এক্সচেঞ্জ ⬅` | Confirm purpose of green text & `⬅️` marker | `needs-review` |
| `doc-nikahnama-translation` | 1 | `–নিকাহনামা অনুবাদ ✅` | Confirm conditional applicability (married students only) | `needs-review` |
| `doc-nikahnama-attested` | 1 | `–নিকাহনামা এটেস্টেড✅` | Confirm exact attestation wording & conditional applicability | `needs-review` |
| `book-misbah` | 1 | `–মিসবাহ` | Ambiguous book title/reference; translation not guessed | `needs-review` |
| `sta-khata` | 3 | `–খাতা✅` | Clarify distinction/overlap with `নোটবুক/খাতা⬅` | `needs-review` |
| `sta-notebook-khata` | 3 | `–নোটবুক/খাতা⬅` | Clarify overlap with `খাতা` and diary entries | `needs-review` |
| `sta-diary` | 4 | `–ডাইরি⬅` | Clarify overlap with `বুক ডাইরি` and `নোটবুক/খাতা` | `needs-review` |
| `sta-book-diary` | 4 | `–বুক ডাইরি (অনেক নোট করতে হয়)✅` | Clarify overlap with `ডাইরি⬅` | `needs-review` |
| `food-isabgol` | 5 | `– ইসপ গুল : ১ পোয়া✅` | Confirm traditional unit (`১ পোয়া` ~250 g) | `needs-review` |
| `food-tukma` | 5 | `– তুকমা : ১ পোয়া✅` | Confirm traditional unit (`১ পোয়া` ~250 g) | `needs-review` |
| `food-maggi-masala` | 5 | `– ম্যাগি মসলা ৩ ডজন✅` | Confirm quantity (`৩ ডজন` sachets/packs) | `needs-review` |
| `food-sugar` | 5 | `– চিনি : ১/২⬅` | Unit missing after `১/২` | `needs-review` |
| `food-salt` | 5 | `– লবণ ১⬅` | Unit missing after `১` | `needs-review` |
| `food-chili-powder` | 6 | `–মরিচের গুঁড়া ১ ✅` | Unit missing after `১` | `needs-review` |
| `food-turmeric-powder` | 6 | `–হলুদের গুঁড়া ✅` | Quantity omitted; confirm if unit matches chili powder | `needs-review` |
| `hh-cutting-board` | 8 | `–তরকারি কাটার পাত✅` | Confirm exact intended phrasing/translation | `needs-review` |
| `hh-meril` | 8 | `–মেরিল⬅` | Ambiguous brand reference (lip balm, petroleum jelly, soap, etc.) | `needs-review` |

*(Note: 17 items total are currently marked `needs-review` in `items.json` to keep all notebook/diary entries and unit-less spices flagged alongside Section 5.2 entries.)*

---

## 5. Content Qualification Notes (Section 5.3)

- **Medical Supplies (`medicine`)**: Labeled strictly as an informational record of items from the source checklist, **not** medical advice. Users are advised to consult a qualified doctor or pharmacist.
- **Baggage & Carry-On Note (Page 9)**: Source note (`বিঃদ্র: তেল, মধু বা লিকুইড জাতীয় কিছু এবং ছুরি, ব্লেড, এ জাতীয় জিনিসগুলো হাত ব্যাগে রাখা যাবে না, এগুলো লাগেজে ঢোকাতে হবে।`) is preserved in `catalog-meta.json` and relevant item notes as source-attributed guidance only, advising users to check current airline, airport, and route regulations.

---

## 6. Change Log (Merged, Reclassified & Ignored Lines)

### 6.1 Merged Duplicates (6 Pairs)
| Target Item ID | Merged Source Pages | Original Texts Retained | Rationale |
| :--- | :---: | :--- | :--- |
| `ele-laptop` | `[1]` | `–ল্যাপটপ \| –ল্যাপটপ (গিয়ে কিনতে হবে) SA` | Top summary entry and `SA` detail entry on page 1 refer to the same item |
| `ess-bicycle` | `[1]` | `–সাইকেল \| –সাইকেল (কেনা লাগতে পারে) SA` | Top summary entry and `SA` detail entry on page 1 refer to the same item |
| `ele-heater` | `[1, 5]` | `–হিটার \| –হিটার (অবশ্যই) (গিয়ে কিনতে হবে) SA` | Identical item listed on page 1 and repeated with `SA` note on page 5 |
| `ele-iron` | `[1, 5]` | `–আইরন✅ \| –আইরন (গিয়ে কিনতে হবে) SA` | Identical item listed on page 1 and repeated with `SA` note on page 5 |
| `ele-rice-cooker` | `[1, 5]` | `–রাইস কুকার✅ \| –রাইস কুকার (গিয়ে কিনতে হবে) SA` | Identical item listed on page 1 and repeated with `SA` note on page 5 |
| `ele-electric-stove` | `[1, 5]` | `–ইলেকট্রিক চুলা✅ \| –ইলেকট্রিক চুলা (গিয়ে কিনতে হবে) SA` | Identical item listed on page 1 and repeated with `SA` note on page 5 |

### 6.2 Reclassified Items
| Item ID | Initial Assumption | Applied Classification | Basis / Source Wording |
| :--- | :--- | :--- | :--- |
| `ess-bicycle` | Unqualified on p.1 top | `conditional` | `(কেনা লাগতে পারে)` ("may need to buy") |
| `clo-shirt-pant` | Unqualified | `conditional` | `(প্রয়োজন মতো)` ("as needed") |
| `clo-handkerchief` | Unqualified | `conditional` | `(প্রয়োজন হলে)` ("if needed") |
| `clo-extra-eyeglasses` | Unqualified | `conditional` | `(চশমাওয়ালাদের জন্য)` ("for glasses wearers") |
| `hh-small-bowl` | Unqualified | `conditional` | `(প্রয়োজনে)` ("if needed") |
| `hh-detergent-powder` | Unqualified | `optional` | `(optional)` |
| `food-snacks-preference` | Unqualified | `optional` | `রুচিমতো খাবার` ("personal-preference foods") |

### 6.3 Non-Item Lines / Empty Bullets Excluded
| Source Page(s) | Original Text | Reason for Exclusion from `items.json` |
| :---: | :--- | :--- |
| `8`, `9` | `–` (empty bullet line) | Blank formatting line with no item content |
| `9` | `বিঃদ্র: তেল, মধু বা লিকুইড...` | Instructional baggage note; preserved in `catalog-meta.json` (`sourceNotes.baggage`) |
