import { describe, expect, it } from "vitest";
import type { CatalogCategory, CatalogItem, CustomChecklistItem } from "../types";
import { calculateCategoryProgress, calculateProgress } from "./progress";

const CATEGORIES: CatalogCategory[] = [
  { id: "essentials", order: 1, name: { en: "Essentials", bn: "প্রয়োজনীয়", ar: "الأساسيات" } },
  { id: "books", order: 2, name: { en: "Books", bn: "বই", ar: "الكتب" } },
];

const SAMPLE_CATALOG: CatalogItem[] = [
  {
    id: "req-1",
    categoryId: "essentials",
    name: { en: "Req 1", bn: "১", ar: "1" },
    requirement: "required",
    purchaseLocation: "before-travel",
    source: {
      page: [1],
      originalText: "req-1",
      originalMarkers: [],
      verificationStatus: "verified",
    },
    active: true,
  },
  {
    id: "opt-1",
    categoryId: "essentials",
    name: { en: "Opt 1", bn: "২", ar: "2" },
    requirement: "optional",
    purchaseLocation: "before-travel",
    source: {
      page: [1],
      originalText: "opt-1",
      originalMarkers: [],
      verificationStatus: "verified",
    },
    active: true,
  },
  {
    id: "cond-1",
    categoryId: "essentials",
    name: { en: "Cond 1", bn: "৩", ar: "3" },
    requirement: "conditional",
    purchaseLocation: "saudi-arabia",
    source: {
      page: [1],
      originalText: "cond-1",
      originalMarkers: ["SA"],
      verificationStatus: "verified",
    },
    active: true,
  },
  {
    id: "book-opt",
    categoryId: "books",
    name: { en: "Book Opt", bn: "৪", ar: "4" },
    requirement: "optional",
    purchaseLocation: "undetermined",
    source: {
      page: [1],
      originalText: "book-opt",
      originalMarkers: [],
      verificationStatus: "verified",
    },
    active: true,
  },
];

describe("Progress calculation engine", () => {
  it("excludes optional and conditional items by default", () => {
    const stats = calculateProgress(
      SAMPLE_CATALOG,
      [
        { itemId: "req-1", completed: true },
        { itemId: "opt-1", completed: true },
        { itemId: "cond-1", completed: true },
      ],
      [],
    );

    expect(stats).toEqual({
      completed: 1,
      total: 1,
      remaining: 0,
      percentage: 100,
    });
  });

  it("includes conditional items when explicitly overridden to required", () => {
    const stats = calculateProgress(
      SAMPLE_CATALOG,
      [
        { itemId: "req-1", completed: true },
        { itemId: "cond-1", completed: false, requirementOverride: "required" },
      ],
      [],
    );

    expect(stats).toEqual({
      completed: 1,
      total: 2,
      remaining: 1,
      percentage: 50,
    });
  });

  it("includes only required custom items in progress math", () => {
    const customItems: CustomChecklistItem[] = [
      {
        id: "c-1",
        categoryId: "essentials",
        name: "Custom Required",
        completed: false,
        requirement: "required",
        createdAt: "2026-11-30T00:00:00Z",
        updatedAt: "2026-11-30T00:00:00Z",
      },
      {
        id: "c-2",
        categoryId: "essentials",
        name: "Custom Optional",
        completed: true,
        requirement: "optional",
        createdAt: "2026-11-30T00:00:00Z",
        updatedAt: "2026-11-30T00:00:00Z",
      },
    ];

    const stats = calculateProgress(
      SAMPLE_CATALOG,
      [{ itemId: "req-1", completed: true }],
      customItems,
    );
    expect(stats).toEqual({
      completed: 1,
      total: 2,
      remaining: 1,
      percentage: 50,
    });
  });

  it("returns null percentage (N/A) for categories with zero applicable required items", () => {
    const byCategory = calculateCategoryProgress(CATEGORIES, SAMPLE_CATALOG, [], []);
    expect(byCategory[1]).toEqual({
      categoryId: "books",
      completed: 0,
      total: 0,
      remaining: 0,
      percentage: null,
    });
  });
});
