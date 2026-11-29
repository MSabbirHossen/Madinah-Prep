import { Route, Routes } from "react-router";
import { AppLayout } from "../components/layout/AppLayout";
import { ChecklistPage } from "../pages/ChecklistPage";
import { DashboardPage } from "../pages/DashboardPage";
import { DeveloperPage } from "../pages/DeveloperPage";
import { NotFoundPage } from "../pages/NotFoundPage";
import { SharedProgressPage } from "../pages/SharedProgressPage";

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/checklist" element={<ChecklistPage />} />
        <Route path="/share/:token" element={<SharedProgressPage />} />
        <Route path="/developer" element={<DeveloperPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
