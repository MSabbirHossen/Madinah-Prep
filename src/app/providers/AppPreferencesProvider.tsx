import type { ReactNode } from "react";
import { UserDataProvider } from "./UserDataProvider";

export function AppPreferencesProvider({ children }: { children: ReactNode }) {
  return <UserDataProvider>{children}</UserDataProvider>;
}
