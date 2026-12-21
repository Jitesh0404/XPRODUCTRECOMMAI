import { AppBar, IconButton, Stack, Toolbar, Typography } from "@mui/material";
import ChatBubbleOutlineRoundedIcon from "@mui/icons-material/ChatBubbleOutlineRounded";
import DarkModeRoundedIcon from "@mui/icons-material/DarkModeRounded";
import LightModeRoundedIcon from "@mui/icons-material/LightModeRounded";
import HistoryRoundedIcon from "@mui/icons-material/HistoryRounded";
import { useNavigate } from "react-router-dom";

export default function AppHeader({ mode, onToggleTheme }) {
  const navigate = useNavigate();
  return (
    <AppBar
      elevation={0}
      position="static"
      color="transparent"
      sx={{ borderBottom: 1, borderColor: "divider" }}
    >
      <Toolbar sx={{ minHeight: { xs: 64, sm: 72 }, px: { xs: 2, sm: 3 } }}>
        <Stack
          direction="row"
          spacing={1.25}
          sx={{ alignItems: "center", flex: 1 }}
        >
          <ChatBubbleOutlineRoundedIcon color="primary" />
          <Typography
            component="h1"
            variant="h1"
            sx={{ fontSize: { xs: "1.15rem", sm: "1.55rem" } }}
          >
            Product Recommendation AI
          </Typography>
        </Stack>
        <IconButton
          aria-label="Past conversations"
          onClick={() => navigate("/history")}
        >
          <HistoryRoundedIcon />
        </IconButton>
        <IconButton aria-label="Toggle color mode" onClick={onToggleTheme}>
          {mode === "dark" ? <LightModeRoundedIcon /> : <DarkModeRoundedIcon />}
        </IconButton>
      </Toolbar>
    </AppBar>
  );
}
