import { Box, Button, Stack, Typography } from "@mui/material";
import CheckroomRoundedIcon from "@mui/icons-material/CheckroomRounded";
import SmartphoneRoundedIcon from "@mui/icons-material/SmartphoneRounded";
import LaptopMacRoundedIcon from "@mui/icons-material/LaptopMacRounded";
import DryCleaningRoundedIcon from "@mui/icons-material/DryCleaningRounded";

const suggestions = [
  { label: "Jeans", icon: CheckroomRoundedIcon },
  { label: "Smartphone", icon: SmartphoneRoundedIcon },
  { label: "Laptop", icon: LaptopMacRoundedIcon },
  { label: "T-Shirt", icon: DryCleaningRoundedIcon },
];

export default function QuickSuggestions({ onSelect, disabled }) {
  return (
    <Box>
      <Typography
        variant="caption"
        color="text.secondary"
        sx={{ display: "block", mb: 1 }}
      >
        Quick suggestions
      </Typography>
      <Stack direction="row" sx={{ gap: 1, overflowX: "auto", pb: 0.5 }}>
        {suggestions.map(({ label, icon: Icon }) => (
          <Button
            key={label}
            type="button"
            variant="outlined"
            startIcon={<Icon />}
            disabled={disabled}
            onClick={() => onSelect(label)}
            sx={{
              flexShrink: 0,
              borderRadius: 2,
              bgcolor: "background.paper",
              px: 1.5,
            }}
          >
            {label}
          </Button>
        ))}
      </Stack>
    </Box>
  );
}
