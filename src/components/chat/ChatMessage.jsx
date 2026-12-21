import { Box, Stack, Typography } from "@mui/material";
import SmartToyRoundedIcon from "@mui/icons-material/SmartToyRounded";
import PersonRoundedIcon from "@mui/icons-material/PersonRounded";

export default function ChatMessage({ message, children }) {
  const ai = message.role === "ai";
  return (
    <Stack
      direction="row"
      spacing={1}
      sx={{
        justifyContent: ai ? "flex-start" : "flex-end",
        "&:hover .message-feedback": { opacity: 1 },
      }}
    >
      {ai && (
        <SmartToyRoundedIcon color="primary" sx={{ mt: 0.5, flexShrink: 0 }} />
      )}
      <Box sx={{ maxWidth: { xs: "82%", sm: "70%" } }}>
        <Box
          sx={{
            bgcolor: ai ? "background.paper" : "primary.main",
            color: ai ? "text.primary" : "primary.contrastText",
            px: 2,
            py: 1.25,
            borderRadius: ai ? "4px 12px 12px 12px" : "12px 4px 12px 12px",
            border: ai ? 1 : 0,
            borderColor: "divider",
          }}
        >
          <Typography variant="body2" sx={{ whiteSpace: "pre-line" }}>
            {message.text}
          </Typography>
        </Box>
        {children}
      </Box>
      {!ai && (
        <PersonRoundedIcon color="action" sx={{ mt: 0.5, flexShrink: 0 }} />
      )}
    </Stack>
  );
}
