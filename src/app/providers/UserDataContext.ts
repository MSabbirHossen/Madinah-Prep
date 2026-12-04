import { createContext } from "react";
import type { Language, Requirement, ThemePreference, UserData } from "../../types";

export interface CustomItemInput {
  name: string;
  categoryId: string;
  requirement: Requirement;
}

export interface UserDataContextValue {
  userData: UserData;
  setDisplayName: (displayName: string) => void;
  setLanguage: (language: Language) => void;
  setTheme: (theme: ThemePreference) => void;
  toggleCatalogItem: (itemId: string) => void;
  setCatalogItemRequirementOverride: (itemId: string, override?: Requirement) => void;
  addCustomItem: (input: CustomItemInput) => void;
  updateCustomItem: (id: string, input: CustomItemInput) => void;
  toggleCustomItem: (id: string) => void;
  deleteCustomItem: (id: string) => void;
  replaceUserData: (nextData: UserData) => void;
  resetProgress: () => void;
}

export const UserDataContext = createContext<UserDataContextValue | null>(null);
