import { describe, expect, it } from "vitest";
import { catalogCategories, catalogItems, catalogMeta } from "./index";

const VALID_REQUIREMENTS = new Set(["required", "optional", "conditional"]);
const VALID_PURCHASE_LOCATIONS = new Set([
  "before-travel",
  "saudi-arabia",
  "either",
  "undetermined",
]);
const VALID_VERIFICATION_STATUSES = new Set(["verified", "needs-review"]);

describe("Catalog schema & traceability", () => {
  it("contains all 9 categories with unique IDs and bn/en/ar names", () => {
    expect(catalogCategories).toHaveLength(9);
    const ids = new Set(catalogCategories.map((category) => category.id));
    expect(ids.size).toBe(catalogCategories.length);

    for (const category of catalogCategories) {
      expect(category.name.bn.trim().length).toBeGreaterThan(0);
      expect(category.name.en.trim().length).toBeGreaterThan(0);
      expect(category.name.ar.trim().length).toBeGreaterThan(0);
    }
  });

  it("gives every catalog item a unique ID, valid category, and complete localization", () => {
    expect(catalogItems.length).toBe(136);
    const categoryIds = new Set(catalogCategories.map((category) => category.id));
    const itemIds = new Set<string>();

    for (const item of catalogItems) {
      expect(item.id.trim().length).toBeGreaterThan(0);
      expect(itemIds.has(item.id), `Duplicate item ID: ${item.id}`).toBe(false);
      itemIds.add(item.id);

      expect(categoryIds.has(item.categoryId), `Unknown categoryId: ${item.categoryId}`).toBe(true);
      expect(item.name.bn.trim().length).toBeGreaterThan(0);
      expect(item.name.en.trim().length).toBeGreaterThan(0);
      expect(item.name.ar.trim().length).toBeGreaterThan(0);

      expect(VALID_REQUIREMENTS.has(item.requirement)).toBe(true);
      expect(VALID_PURCHASE_LOCATIONS.has(item.purchaseLocation)).toBe(true);
      expect(VALID_VERIFICATION_STATUSES.has(item.source.verificationStatus)).toBe(true);
    }
  });

  it("preserves original text, SA locations, and unresolved markers", () => {
    for (const item of catalogItems) {
      expect(item.source.originalText.trim().length).toBeGreaterThan(0);

      if (item.source.originalMarkers.includes("SA")) {
        expect(item.purchaseLocation).toBe("saudi-arabia");
      }

      expect(item.source.originalMarkers).not.toContain("✅");
      expect(item.source.originalMarkers).not.toContain("⬅️");
      expect(item.source.originalMarkers).not.toContain("⬅");
      expect(item.source.originalText).not.toMatch(/[✅⬅]/);
    }

    const kantha = catalogItems.find((item) => item.id === "hh-kantha");
    expect(kantha?.source.originalMarkers).toContain("H/B");

    const misbah = catalogItems.find((item) => item.id === "book-misbah");
    expect(misbah?.source.verificationStatus).toBe("needs-review");

    const meril = catalogItems.find((item) => item.id === "hh-meril");
    expect(meril?.source.verificationStatus).toBe("needs-review");
  });

  it("includes catalog version and source attribution metadata", () => {
    expect(catalogMeta.catalogVersion).toBe("1.1.0");
    expect(catalogMeta.sourceDocument.filename).toBe("মদিনা-বাজার.pdf");
    expect(catalogMeta.sourceDocument.pageCount).toBe(9);
    expect(catalogMeta.sourceNotes.baggage.page).toBe(9);
  });

  it("marks cooking-affiliated items as conditional with localized notes", () => {
    const cookingIds = [
      "ele-rice-cooker",
      "ele-electric-stove",
      "food-maggi-masala",
      "food-salt",
      "food-fenugreek",
      "food-rice",
      "food-polao-rice",
      "food-red-lentils",
      "food-garam-masala",
      "food-chili-powder",
      "food-turmeric-powder",
      "food-cumin-powder",
      "food-mix-masala",
      "food-coriander-powder",
      "food-ginger-powder",
      "food-garlic-powder",
      "food-garlic",
      "food-mustard-oil",
      "food-dried-chili",
      "food-onion-potato",
      "food-soybean-oil",
      "hh-curry-pan",
      "hh-cooking-pot",
      "hh-cutting-board",
    ];

    for (const id of cookingIds) {
      const item = catalogItems.find((entry) => entry.id === id);
      expect(item, `Missing cooking item: ${id}`).toBeDefined();
      expect(item?.requirement).toBe("conditional");
      expect(item?.note?.en).toContain("If you don't cook, this is unnecessary.");
      expect(item?.note?.bn).toContain("আপনি যদি রান্না না করেন, তবে এটি অপ্রয়োজনীয়।");
      expect(item?.note?.ar).toContain("إذا كنت لا تطبخ، فهذا غير ضروري.");
    }
  });
});
