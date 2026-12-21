import { useState } from "react";
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
} from "@mui/material";

export default function FeedbackModal({
  open,
  initialValue = "",
  onClose,
  onSubmit,
}) {
  const [feedback, setFeedback] = useState(initialValue);

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Provide Additional Feedback</DialogTitle>
      <DialogContent>
        <Box
          component="form"
          id="feedback-form"
          onSubmit={(event) => {
            event.preventDefault();
            onSubmit(feedback);
          }}
          sx={{ pt: 1 }}
        >
          <TextField
            autoFocus
            fullWidth
            multiline
            minRows={4}
            value={feedback}
            onChange={(event) => setFeedback(event.target.value)}
            placeholder="Tell us how we can improve"
          />
        </Box>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button type="button" onClick={onClose}>
          Cancel
        </Button>
        <Button type="submit" form="feedback-form" variant="contained">
          Submit
        </Button>
      </DialogActions>
    </Dialog>
  );
}
