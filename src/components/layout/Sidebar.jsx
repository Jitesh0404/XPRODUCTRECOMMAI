import {
  Box,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
} from "@mui/material";
import ChatRoundedIcon from "@mui/icons-material/ChatRounded";
import HistoryRoundedIcon from "@mui/icons-material/HistoryRounded";
import { Link, useLocation } from "react-router-dom";

export default function Sidebar() {
  const location = useLocation();
  return (
    <Box
      component="aside"
      sx={{
        width: 210,
        display: { xs: "none", md: "block" },
        borderRight: 1,
        borderColor: "divider",
        bgcolor: "background.paper",
        p: 2,
      }}
    >
      <Typography variant="overline" color="text.secondary" sx={{ px: 1 }}>
        Workspace
      </Typography>
      <List>
        <ListItemButton
          component={Link}
          to="/"
          href="/"
          selected={location.pathname === "/"}
        >
          <ListItemIcon sx={{ minWidth: 36 }}>
            <ChatRoundedIcon />
          </ListItemIcon>
          <ListItemText primary="Chat" />
        </ListItemButton>
        <ListItemButton
          component={Link}
          to="/history"
          href="/history"
          selected={location.pathname === "/history"}
        >
          <ListItemIcon sx={{ minWidth: 36 }}>
            <HistoryRoundedIcon />
          </ListItemIcon>
          <ListItemText primary="Past Conversations" />
        </ListItemButton>
      </List>
    </Box>
  );
}
