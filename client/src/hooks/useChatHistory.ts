import { useState, useEffect } from "react";
import { ChatMessage } from "@/lib/types";

export function useChatHistory() {
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Load chat history from localStorage on mount
    const stored = localStorage.getItem("chatHistory");
    if (stored) {
      try {
        const parsedHistory = JSON.parse(stored);
        setChatHistory(parsedHistory);
      } catch (error) {
        console.error("Failed to parse chat history:", error);
        setChatHistory([]);
      }
    }
    setIsLoaded(true);
  }, []);

  const addMessage = (message: ChatMessage) => {
    const updatedHistory = [...chatHistory, message];
    setChatHistory(updatedHistory);
    localStorage.setItem("chatHistory", JSON.stringify(updatedHistory));
  };

  const addMessages = (messages: ChatMessage[]) => {
    const updatedHistory = [...chatHistory, ...messages];
    setChatHistory(updatedHistory);
    localStorage.setItem("chatHistory", JSON.stringify(updatedHistory));
  };

  const clearHistory = () => {
    setChatHistory([]);
    localStorage.removeItem("chatHistory");
  };

  const deleteMessage = (messageId: string) => {
    const updatedHistory = chatHistory.filter(msg => msg.id !== messageId);
    setChatHistory(updatedHistory);
    localStorage.setItem("chatHistory", JSON.stringify(updatedHistory));
  };

  return {
    chatHistory,
    addMessage,
    addMessages,
    clearHistory,
    deleteMessage,
    isLoaded
  };
}