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
import { useLocation, useNavigate } from "react-router-dom";

export default function Sidebar() {
  const navigate = useNavigate();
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
          selected={location.pathname === "/"}
          onClick={() => navigate("/")}
        >
          <ListItemIcon sx={{ minWidth: 36 }}>
            <ChatRoundedIcon />
          </ListItemIcon>
          <ListItemText primary="Chat" />
        </ListItemButton>
        <ListItemButton
          selected={location.pathname === "/history"}
          onClick={() => navigate("/history")}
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
