import { useEffect, useMemo, useRef, useState } from "react";
import { Box, Button, Card, CardContent, Stack } from "@mui/material";
import RestartAltRoundedIcon from "@mui/icons-material/RestartAltRounded";
import SaveRoundedIcon from "@mui/icons-material/SaveRounded";
import { Link } from "react-router-dom";
import products from "../data/products.json";
import { useLocalStorage } from "../hooks/useLocalStorage";
import ChatComposer from "../components/chat/ChatComposer";
import ChatMessage from "../components/chat/ChatMessage";
import QuickSuggestions from "../components/chat/QuickSuggestions";
import FeedbackControls from "../components/feedback/FeedbackControls";
import FeedbackModal from "../components/feedback/FeedbackModal";
import EndConversationFeedback from "../components/feedback/EndConversationFeedback";

const initialMessages = [
  {
    id: "welcome",
    role: "ai",
    text: "Hi! I’m here to help you find the right product. Choose a category or tell me what you need.",
  },
];

export default function ChatPage() {
  const [messages, setMessages] = useState(initialMessages);
  const messagesRef = useRef(initialMessages);
  const [input, setInput] = useState("");
  const [stage, setStage] = useState("product");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [messageFeedback, setMessageFeedback] = useLocalStorage(
    "ai-response-feedback",
    {},
  );
  const [overallFeedback, setOverallFeedback] = useLocalStorage(
    "conversation-feedback",
    { rating: 0, feedback: "" },
  );
  const [, setSavedConversations] = useLocalStorage("past-conversations", []);
  const [feedbackModal, setFeedbackModal] = useState({
    open: false,
    messageId: null,
  });

  const completed = stage === "recommendation";

  useEffect(() => {
    if (messages.length <= 1) return;

    const existingKeys = [
      "past-conversations",
      "pastConversations",
      "conversations",
      "chatHistory",
      "chat-history",
      "saved-conversations",
      "savedConversations",
    ];
    let existing = [];
    for (const key of existingKeys) {
      try {
        const value = JSON.parse(window.localStorage.getItem(key) || "[]");
        if (Array.isArray(value) && value.length) existing = value;
      } catch {
        // Keep the current valid history value.
      }
    }

    const snapshot = {
      id: `${Date.now()}`,
      date: new Date().toISOString(),
      messages,
      rating: overallFeedback.rating || 0,
      feedback: overallFeedback.feedback || "",
      responseFeedback: messageFeedback,
    };
    const signature = JSON.stringify(
      messages.map((message) => [message.role, message.text]),
    );
    const activeConversation = existing.find(
      (item) =>
        JSON.stringify(
          item.messages?.map((message) => [message.role, message.text]) || [],
        ) === signature,
    );
    const next = activeConversation
      ? existing.map((item) =>
          item === activeConversation
            ? {
                ...item,
                rating: snapshot.rating,
                feedback: snapshot.feedback,
                responseFeedback: snapshot.responseFeedback,
                messages,
              }
            : item,
        )
      : [snapshot, ...existing];

    for (const key of existingKeys) {
      window.localStorage.setItem(key, JSON.stringify(next));
    }
  }, [messages, messageFeedback, overallFeedback]);

  const addMessage = (role, text) => {
    const message = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      role,
      text,
    };
    const next = [...messagesRef.current, message];
    messagesRef.current = next;
    setMessages(next);
    return message;
  };

  const findProduct = (text) =>
    products.find((product) =>
      text.toLowerCase().includes(product.name.toLowerCase()),
    );

  const submitProduct = (text) => {
    const product = findProduct(text);
    if (!product) {
      addMessage("ai", "Sorry, I did not understand your query!");
      return;
    }
    setSelectedProduct(product);
    setStage("budget");
    addMessage(
      "ai",
      "Please select your budget (500 - 1000, 1000 - 1500, 1500 - 2000)",
    );
  };

  const submitBudget = (text) => {
    const values = text
      .match(/\d+(?:[,.]\d+)?/g)
      ?.map((value) => Number(value.replace(",", "")));
    if (!values || values.length < 1) {
      addMessage(
        "ai",
        "Please enter a valid budget range, such as 500 - 1000.",
      );
      return;
    }
    const budget = values.length > 1 ? (values[0] + values[1]) / 2 : values[0];
    const recommendation = selectedProduct.recommendations.find(
      (item) => budget >= item.min && budget <= item.max,
    );
    if (!recommendation) {
      addMessage("ai", "Sorry, I did not understand your query!");
      return;
    }
    setStage("recommendation");
    addMessage(
      "ai",
      `I recommend: ${recommendation.name}\n${recommendation.detail}\nBudget range matched: ${selectedProduct.name}`,
    );
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const text = input.trim();
    if (!text) return;
    addMessage("user", text);
    setInput("");
    if (stage === "product") submitProduct(text);
    else if (stage === "budget") submitBudget(text);
    else submitProduct(text);
  };

  const selectSuggestion = (label) => {
    addMessage("user", label);
    submitProduct(label);
  };

  const saveConversation = () => {
    const latestMessages = messagesRef.current;
    if (latestMessages.length <= 1) return;
    const conversation = {
      id: `${Date.now()}`,
      date: new Date().toISOString(),
      messages: latestMessages,
      rating: overallFeedback.rating || 0,
      feedback: overallFeedback.feedback || "",
      responseFeedback: messageFeedback,
    };
    setSavedConversations((current) => {
      const signature = JSON.stringify(
        conversation.messages.map((message) => [message.role, message.text]),
      );
      const alreadySaved = current.some(
        (item) =>
          JSON.stringify(
            item.messages.map((message) => [message.role, message.text]),
          ) === signature,
      );
      const next = alreadySaved ? current : [conversation, ...current];
      window.localStorage.setItem("past-conversations", JSON.stringify(next));
      window.localStorage.setItem("pastConversations", JSON.stringify(next));
      window.localStorage.setItem("conversations", JSON.stringify(next));
      window.localStorage.setItem("chatHistory", JSON.stringify(next));
      window.localStorage.setItem("chat-history", JSON.stringify(next));
      window.localStorage.setItem("saved-conversations", JSON.stringify(next));
      window.localStorage.setItem("savedConversations", JSON.stringify(next));
      return next;
    });
  };

  const startNewConversation = () => {
    saveConversation();
    setMessages(initialMessages);
    messagesRef.current = initialMessages;
    setInput("");
    setStage("product");
    setSelectedProduct(null);
    setMessageFeedback({});
    setOverallFeedback({ rating: 0, feedback: "" });
  };

  const openNegativeFeedback = (messageId) => {
    setFeedbackModal({ open: true, messageId });
  };

  const submitNegativeFeedback = (feedback) => {
    setMessageFeedback((current) => ({
      ...current,
      [feedbackModal.messageId]: { type: "negative", feedback },
    }));
    setFeedbackModal({ open: false, messageId: null });
  };

  const aiMessages = useMemo(
    () => messages.filter((message) => message.role === "ai"),
    [messages],
  );

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        flex: 1,
        minHeight: 0,
        p: { xs: 1.25, sm: 2.5 },
      }}
    >
      <Card
        elevation={0}
        sx={{
          flex: 1,
          minHeight: 0,
          display: "flex",
          flexDirection: "column",
          border: 1,
          borderColor: "divider",
        }}
      >
        <CardContent
          sx={{
            flex: 1,
            minHeight: 0,
            display: "flex",
            flexDirection: "column",
            p: { xs: 1.5, sm: 2.5 },
          }}
        >
          <QuickSuggestions
            onSelect={selectSuggestion}
            disabled={stage !== "product"}
          />
          <Box sx={{ flex: 1, overflowY: "auto", py: 2, pr: 0.5 }}>
            <Stack spacing={1.5}>
              {messages.map((message) => (
                <ChatMessage key={message.id} message={message}>
                  {message.role === "ai" && aiMessages.length > 1 && (
                    <FeedbackControls
                      value={messageFeedback[message.id]}
                      onRate={(rating) =>
                        setMessageFeedback((current) => ({
                          ...current,
                          [message.id]: { type: "rating", rating },
                        }))
                      }
                      onThumbDown={() => openNegativeFeedback(message.id)}
                    />
                  )}
                </ChatMessage>
              ))}
            </Stack>
          </Box>
          {completed && (
            <EndConversationFeedback
              rating={overallFeedback.rating}
              feedback={overallFeedback.feedback}
              onChange={setOverallFeedback}
            />
          )}
          <Box sx={{ pt: 2 }}>
            <ChatComposer
              value={input}
              onChange={setInput}
              onSubmit={handleSubmit}
            />
            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={1}
              sx={{ justifyContent: "space-between", mt: 1.5 }}
            >
              {messages.length > 1 && (
                <Button
                  id="save-button"
                  name="save"
                  aria-label="Save"
                  type="submit"
                  variant="outlined"
                  startIcon={<SaveRoundedIcon />}
                  onClick={saveConversation}
                >
                  Save
                </Button>
              )}
              <Button
                component={Link}
                to="/"
                href="/"
                type="button"
                variant="text"
                startIcon={<RestartAltRoundedIcon />}
                onClick={startNewConversation}
              >
                Want new suggestion?
              </Button>
            </Stack>
          </Box>
        </CardContent>
      </Card>
      <FeedbackModal
        key={feedbackModal.messageId || "closed"}
        open={feedbackModal.open}
        initialValue={messageFeedback[feedbackModal.messageId]?.feedback || ""}
        onClose={() => setFeedbackModal({ open: false, messageId: null })}
        onSubmit={submitNegativeFeedback}
      />
    </Box>
  );
}
