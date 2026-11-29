import type { CatalogCategory, CatalogItem } from "../../types";
import catalogMetaJson from "./catalog-meta.json";
import categoriesJson from "./categories.json";
import itemsJson from "./items.json";

export interface CatalogMeta {
  catalogVersion: string;
  schemaVersion: number;
  lastReviewed: string;
  sourceDocument: {
    filename: string;
    titleBn: string;
    pageCount: number;
    checkmarksPolicy: string;
  };
  markers: Record<string, string>;
  sourceNotes: {
    baggage: {
      page: number;
      originalText: string;
      attribution: string;
    };
    medical: {
      attribution: string;
    };
  };
}

export const catalogCategories: CatalogCategory[] = [...(categoriesJson as CatalogCategory[])].sort(
  (a, b) => a.order - b.order,
);

export const catalogItems: CatalogItem[] = itemsJson as CatalogItem[];

export const catalogMeta: CatalogMeta = catalogMetaJson as CatalogMeta;
