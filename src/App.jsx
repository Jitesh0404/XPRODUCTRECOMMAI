import { useMemo } from "react";
import { CssBaseline, ThemeProvider } from "@mui/material";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import AppShell from "./components/layout/AppShell";
import ChatPage from "./pages/ChatPage";
import HistoryPage from "./pages/HistoryPage";
import { useLocalStorage } from "./hooks/useLocalStorage";
import { createAppTheme } from "./theme/theme";

export default function App() {
  const [mode, setMode] = useLocalStorage("color-mode", "light");
  const theme = useMemo(() => createAppTheme(mode), [mode]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <Routes>
          <Route
            element={
              <AppShell
                mode={mode}
                onToggleTheme={() =>
                  setMode((current) => (current === "light" ? "dark" : "light"))
                }
              />
            }
          >
            <Route index element={<ChatPage />} />
            <Route path="history" element={<HistoryPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}
