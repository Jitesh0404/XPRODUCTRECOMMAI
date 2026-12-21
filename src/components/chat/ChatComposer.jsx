import { Box, Button, Stack, TextField } from "@mui/material";
import SendRoundedIcon from "@mui/icons-material/SendRounded";

export default function ChatComposer({ value, onChange, onSubmit, disabled }) {
  return (
    <Box component="form" onSubmit={onSubmit}>
      <Stack direction="row" spacing={1}>
        <TextField
          fullWidth
          size="small"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Please tell me about your query!"
          disabled={disabled}
          sx={{
            "& .MuiOutlinedInput-root": {
              bgcolor: "background.paper",
              borderRadius: 2,
            },
          }}
        />
        <Button
          id="ask-button"
          name="ask"
          aria-label="Ask"
          type="submit"
          variant="contained"
          disabled={disabled}
          sx={{ minWidth: 92 }}
          endIcon={<SendRoundedIcon />}
        >
          Ask
        </Button>
      </Stack>
    </Box>
  );
}
