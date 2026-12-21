import { Box } from "@mui/material";
import { Outlet } from "react-router-dom";
import AppHeader from "./AppHeader";
import Sidebar from "./Sidebar";

export default function AppShell({ mode, onToggleTheme }) {
  return (
    <Box
      sx={{
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        bgcolor: "background.default",
      }}
    >
      <AppHeader mode={mode} onToggleTheme={onToggleTheme} />
      <Box sx={{ flex: 1, minHeight: 0, display: "flex" }}>
        <Sidebar />
        <Outlet />
      </Box>
    </Box>
  );
}
