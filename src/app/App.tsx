import { BrowserRouter } from "react-router";
import { AppPreferencesProvider } from "./providers/AppPreferencesProvider";
import { AppRoutes } from "./router";

export function App() {
  return (
    <AppPreferencesProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <AppRoutes />
      </BrowserRouter>
    </AppPreferencesProvider>
  );
}

export default App;
