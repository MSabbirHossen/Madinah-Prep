import { BrowserRouter } from "react-router";
import { AppPreferencesProvider } from "./providers/AppPreferencesProvider";
import { AppRoutes } from "./router";

export function App() {
  return (
    <AppPreferencesProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AppPreferencesProvider>
  );
}

export default App;
