export type Language = "bn" | "en" | "ar";

export type ThemePreference = "light" | "dark" | "system";

export type Requirement = "required" | "optional" | "conditional";

export type PurchaseLocation = "before-travel" | "saudi-arabia" | "either" | "undetermined";

export interface CatalogCategory {
  id: string;
  name: Record<Language, string>;
  order: number;
}

export interface CatalogItem {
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

export interface UserPreferences {
  language: Language;
  theme: ThemePreference;
}

export interface UserChecklistItemState {
  itemId: string;
  completed: boolean;
  requirementOverride?: Requirement;
}

export interface CustomChecklistItem {
  id: string;
  categoryId: string;
  name: string;
  completed: boolean;
  requirement: Requirement;
  createdAt: string;
  updatedAt: string;
}

export interface UserData {
  schemaVersion: number;
  displayName: string;
  preferences: UserPreferences;
  checklistState: UserChecklistItemState[];
  customItems: CustomChecklistItem[];
  updatedAt: string;
}
