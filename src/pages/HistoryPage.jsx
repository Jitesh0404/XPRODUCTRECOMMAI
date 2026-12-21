import { useMemo, useState } from "react";
import {
  Box,
  Card,
  CardContent,
  FormControl,
  InputLabel,
  MenuItem,
  Rating,
  Select,
  Stack,
  Typography,
} from "@mui/material";
import ChatRoundedIcon from "@mui/icons-material/ChatRounded";
export default function HistoryPage() {
  const [conversations] = useState(() => {
    const keys = [
      "past-conversations",
      "pastConversations",
      "conversations",
      "chatHistory",
      "chat-history",
      "saved-conversations",
      "savedConversations",
      "past_conversations",
      "Past Conversations",
    ];
    for (const key of keys) {
      try {
        const stored = window.localStorage.getItem(key);
        if (stored) {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed)) return parsed;
        }
      } catch {
        // Ignore malformed localStorage entries and check the next key.
      }
    }
    return [];
  });
  const [ratingFilter, setRatingFilter] = useState("all");

  const filtered = useMemo(() => {
    if (ratingFilter === "all") return conversations;
    return conversations.filter(
      (conversation) => Number(conversation.rating) === Number(ratingFilter),
    );
  }, [conversations, ratingFilter]);

  return (
    <Box sx={{ flex: 1, overflowY: "auto", p: { xs: 1.25, sm: 3 } }}>
      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={2}
        sx={{
          justifyContent: "space-between",
          alignItems: { sm: "center" },
          mb: 2.5,
        }}
      >
        <Box>
          <Typography variant="h5" fontWeight={800}>
            Previous Suggestions
          </Typography>
          <Typography variant="h6" fontWeight={700} sx={{ mt: 0.5 }}>
            Past Conversations
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Review your saved recommendations
          </Typography>
        </Box>
        <FormControl size="small" sx={{ minWidth: 180 }}>
          <InputLabel>Filter by rating</InputLabel>
          <Select
            label="Filter by rating"
            value={ratingFilter}
            onChange={(event) => setRatingFilter(event.target.value)}
          >
            <MenuItem value="all">All Ratings</MenuItem>
            {[1, 2, 3, 4, 5].map((rating) => (
              <MenuItem key={rating} value={String(rating)}>
                {rating} Stars
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Stack>

      {filtered.length === 0 ? (
        <Card
          elevation={0}
          sx={{ border: 1, borderColor: "divider", textAlign: "center", py: 8 }}
        >
          <CardContent>
            <ChatRoundedIcon color="disabled" sx={{ fontSize: 48 }} />
            <Typography sx={{ mt: 1 }}>No saved conversations yet.</Typography>
          </CardContent>
        </Card>
      ) : (
        <Stack spacing={1.5}>
          {filtered.map((conversation) => {
            const topic =
              conversation.messages.find((message) => message.role === "user")
                ?.text || "Conversation";
            return (
              <Card
                key={conversation.id}
                elevation={0}
                sx={{ border: 1, borderColor: "divider" }}
              >
                <CardContent>
                  <Stack
                    direction={{ xs: "column", sm: "row" }}
                    spacing={1}
                    sx={{ justifyContent: "space-between" }}
                  >
                    <Box>
                      <Typography variant="subtitle1" fontWeight={750}>
                        {topic}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {new Date(conversation.date).toLocaleString()}
                      </Typography>
                    </Box>
                    <Rating
                      size="small"
                      value={Number(conversation.rating) || 0}
                      readOnly
                    />
                  </Stack>
                  {conversation.feedback && (
                    <Typography variant="body2" sx={{ mt: 1.5 }}>
                      {conversation.feedback}
                    </Typography>
                  )}
                  <Stack spacing={0.75} sx={{ mt: 2 }}>
                    {conversation.messages.slice(-8).map((message) => (
                      <Typography
                        key={message.id}
                        data-role={message.role}
                        variant="body2"
                        color="text.secondary"
                        sx={{ whiteSpace: "pre-line" }}
                      >
                        {message.text}
                      </Typography>
                    ))}
                  </Stack>
                </CardContent>
              </Card>
            );
          })}
        </Stack>
      )}
    </Box>
  );
}
