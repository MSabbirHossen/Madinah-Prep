import { useEffect, useState, type ReactNode } from "react";
import i18n from "../../i18n";
import { loadUserData, saveUserData } from "../../services/storage/userData";
import type {
  CustomChecklistItem,
  Language,
  Requirement,
  ThemePreference,
  UserChecklistItemState,
  UserData,
} from "../../types";
import { AppPreferencesContext } from "./AppPreferencesContext";
import { UserDataContext, type CustomItemInput } from "./UserDataContext";

function resolveDarkMode(theme: ThemePreference): boolean {
  if (theme === "dark") {
    return true;
  }
  if (theme === "light") {
    return false;
  }
  if (typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

function generateCustomItemId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return `custom-${crypto.randomUUID()}`;
  }
  return `custom-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function UserDataProvider({ children }: { children: ReactNode }) {
  const [userData, setUserData] = useState<UserData>(() => loadUserData());
  const { language, theme } = userData.preferences;
  const isRtl = language === "ar";

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = isRtl ? "rtl" : "ltr";
    void i18n.changeLanguage(language);
  }, [language, isRtl]);

  useEffect(() => {
    const applyTheme = () => {
      document.documentElement.classList.toggle("dark", resolveDarkMode(theme));
    };

    applyTheme();

    if (theme !== "system" || typeof window.matchMedia !== "function") {
      return undefined;
    }

    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    mediaQuery.addEventListener("change", applyTheme);
    return () => mediaQuery.removeEventListener("change", applyTheme);
  }, [theme]);

  const updateAndPersist = (updater: (prev: UserData) => UserData) => {
    setUserData((prev) => {
      const next = {
        ...updater(prev),
        updatedAt: new Date().toISOString(),
      };
      saveUserData(next);
      return next;
    });
  };

  const setDisplayName = (displayName: string) => {
    updateAndPersist((prev) => ({
      ...prev,
      displayName: displayName.trim(),
    }));
  };

  const setLanguage = (nextLanguage: Language) => {
    updateAndPersist((prev) => ({
      ...prev,
      preferences: { ...prev.preferences, language: nextLanguage },
    }));
  };

  const setTheme = (nextTheme: ThemePreference) => {
    updateAndPersist((prev) => ({
      ...prev,
      preferences: { ...prev.preferences, theme: nextTheme },
    }));
  };

  const toggleCatalogItem = (itemId: string) => {
    updateAndPersist((prev) => {
      const existing = prev.checklistState.find((entry) => entry.itemId === itemId);
      let nextState: UserChecklistItemState[];
      if (existing) {
        nextState = prev.checklistState.map((entry) =>
          entry.itemId === itemId ? { ...entry, completed: !entry.completed } : entry,
        );
      } else {
        nextState = [...prev.checklistState, { itemId, completed: true }];
      }
      return {
        ...prev,
        checklistState: nextState,
      };
    });
  };

  const setCatalogItemRequirementOverride = (itemId: string, override?: Requirement) => {
    updateAndPersist((prev) => {
      const existing = prev.checklistState.find((entry) => entry.itemId === itemId);
      let nextState: UserChecklistItemState[];

      if (existing) {
        nextState = prev.checklistState
          .map((entry) => {
            if (entry.itemId !== itemId) {
              return entry;
            }
            const updated: UserChecklistItemState = {
              itemId: entry.itemId,
              completed: entry.completed,
            };
            if (override) {
              updated.requirementOverride = override;
            }
            return updated;
          })
          .filter((entry) => entry.completed || entry.requirementOverride !== undefined);
      } else if (override) {
        nextState = [
          ...prev.checklistState,
          { itemId, completed: false, requirementOverride: override },
        ];
      } else {
        nextState = prev.checklistState;
      }

      return {
        ...prev,
        checklistState: nextState,
      };
    });
  };

  const addCustomItem = (input: CustomItemInput) => {
    const trimmedName = input.name.trim();
    if (!trimmedName) {
      return;
    }
    const now = new Date().toISOString();
    const created: CustomChecklistItem = {
      id: generateCustomItemId(),
      categoryId: input.categoryId,
      name: trimmedName,
      completed: false,
      requirement: input.requirement,
      createdAt: now,
      updatedAt: now,
    };
    updateAndPersist((prev) => ({
      ...prev,
      customItems: [created, ...prev.customItems],
    }));
  };

  const updateCustomItem = (id: string, input: CustomItemInput) => {
    const trimmedName = input.name.trim();
    if (!trimmedName) {
      return;
    }
    const now = new Date().toISOString();
    updateAndPersist((prev) => ({
      ...prev,
      customItems: prev.customItems.map((item) =>
        item.id === id
          ? {
              ...item,
              name: trimmedName,
              categoryId: input.categoryId,
              requirement: input.requirement,
              updatedAt: now,
            }
          : item,
      ),
    }));
  };

  const toggleCustomItem = (id: string) => {
    const now = new Date().toISOString();
    updateAndPersist((prev) => ({
      ...prev,
      customItems: prev.customItems.map((item) =>
        item.id === id ? { ...item, completed: !item.completed, updatedAt: now } : item,
      ),
    }));
  };

  const deleteCustomItem = (id: string) => {
    updateAndPersist((prev) => ({
      ...prev,
      customItems: prev.customItems.filter((item) => item.id !== id),
    }));
  };

  const replaceUserData = (nextData: UserData) => {
    const normalized: UserData = {
      ...nextData,
      updatedAt: new Date().toISOString(),
    };
    setUserData(normalized);
    saveUserData(normalized);
  };

  const resetProgress = () => {
    const now = new Date().toISOString();
    updateAndPersist((prev) => ({
      ...prev,
      checklistState: prev.checklistState
        .filter((entry) => entry.requirementOverride !== undefined)
        .map((entry) => ({
          itemId: entry.itemId,
          completed: false,
          requirementOverride: entry.requirementOverride,
        })),
      customItems: prev.customItems.map((item) =>
        item.completed ? { ...item, completed: false, updatedAt: now } : item,
      ),
    }));
  };

  return (
    <UserDataContext.Provider
      value={{
        userData,
        setDisplayName,
        setLanguage,
        setTheme,
        toggleCatalogItem,
        setCatalogItemRequirementOverride,
        addCustomItem,
        updateCustomItem,
        toggleCustomItem,
        deleteCustomItem,
        replaceUserData,
        resetProgress,
      }}
    >
      <AppPreferencesContext.Provider
        value={{
          language,
          theme,
          isRtl,
          setLanguage,
          setTheme,
        }}
      >
        {children}
      </AppPreferencesContext.Provider>
    </UserDataContext.Provider>
  );
}
