import { useContext } from "react";
import { UserDataContext, type UserDataContextValue } from "../app/providers/UserDataContext";

export function useUserData(): UserDataContextValue {
  const context = useContext(UserDataContext);
  if (!context) {
    throw new Error("useUserData must be used within UserDataProvider");
  }
  return context;
}
