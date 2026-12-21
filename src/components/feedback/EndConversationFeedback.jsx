import { useState } from "react";
import {
  Box,
  Button,
  Rating,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

export default function EndConversationFeedback({
  rating,
  feedback,
  onChange,
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <Box sx={{ borderTop: 1, borderColor: "divider", pt: 2 }}>
      {!expanded ? (
        <Button type="button" variant="text" onClick={() => setExpanded(true)}>
          Rate this conversation
        </Button>
      ) : (
        <Stack spacing={1.25}>
          <Typography variant="subtitle2">
            How useful was this conversation?
          </Typography>
          <Rating
            value={rating || 0}
            onChange={(_, value) => onChange({ rating: value || 0, feedback })}
          />
          <TextField
            size="small"
            multiline
            minRows={2}
            value={feedback}
            onChange={(event) =>
              onChange({ rating, feedback: event.target.value })
            }
            placeholder="Optional feedback"
          />
        </Stack>
      )}
    </Box>
  );
}
