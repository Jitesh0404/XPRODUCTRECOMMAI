import { Box, IconButton, Rating, Stack } from "@mui/material";
import ThumbUpAltRoundedIcon from "@mui/icons-material/ThumbUpAltRounded";
import ThumbDownAltRoundedIcon from "@mui/icons-material/ThumbDownAltRounded";

export default function FeedbackControls({ value, onRate, onThumbDown }) {
  return (
    <Stack
      className="message-feedback"
      direction="row"
      spacing={0.25}
      sx={{
        alignItems: "center",
        mt: 0.5,
        opacity: { xs: 1, md: 0 },
        transition: "opacity 160ms ease",
      }}
    >
      <IconButton
        size="small"
        aria-label="Thumbs up"
        onClick={() => onRate(value?.type === "rating" ? value.rating : 5)}
      >
        <ThumbUpAltRoundedIcon fontSize="small" />
      </IconButton>
      {value?.type === "rating" && (
        <Box>
          <Rating
            size="small"
            value={value.rating}
            onChange={(_, rating) => rating && onRate(rating)}
          />
        </Box>
      )}
      <IconButton size="small" aria-label="Thumbs down" onClick={onThumbDown}>
        <ThumbDownAltRoundedIcon fontSize="small" />
      </IconButton>
    </Stack>
  );
}
