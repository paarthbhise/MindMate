import { useState, useEffect, useRef } from "react";
import { ChatMessage } from "@/lib/types";
import { sendMockMessage, checkForCrisisKeywords } from "@/services/mockChat";
import { useToast } from "@/hooks/use-toast";
import { useChatHistory } from "@/hooks/useChatHistory";
import { getUserProfile } from "@/lib/userProfile";
import MessageBubble from "./MessageBubble";
import LoadingSpinner from "./LoadingSpinner";
import SafetyModal from "./SafetyModal";
import { useLocation } from "wouter";

export default function ChatWindow() {
  const { chatHistory, addMessage, clearHistory, isLoaded } = useChatHistory();
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [showSafetyModal, setShowSafetyModal] = useState(false);
  const [customQuickReplies, setCustomQuickReplies] = useState<string[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();
  const [, setLocation] = useLocation();

  // Load custom quick replies from localStorage
  useEffect(() => {
    const stored = localStorage.getItem("customQuickReplies");
    if (stored) {
      try {
        setCustomQuickReplies(JSON.parse(stored));
      } catch (error) {
        console.error("Failed to parse custom quick replies:", error);
      }
    }
  }, []);

  // Initialize chat with personalized welcome message if no history exists
  useEffect(() => {
    if (isLoaded && chatHistory.length === 0) {
      const profile = getUserProfile();
      const userName = profile?.name || "friend";
      const hour = new Date().getHours();
      let greeting = "Hello";
      
      if (hour < 12) greeting = "Good morning";
      else if (hour < 17) greeting = "Good afternoon";
      else greeting = "Good evening";

      const welcomeMessage: ChatMessage = {
        id: "welcome",
        text: `${greeting}, ${userName}! I'm MindMate, your supportive companion. How are you feeling today?`,
        sender: "bot",
        timestamp: Date.now(),
      };
      addMessage(welcomeMessage);
    }
  }, [isLoaded, chatHistory.length, addMessage]);

  // Auto scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatHistory, isTyping]);

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isTyping) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      text: inputValue.trim(),
      sender: "user",
      timestamp: Date.now(),
    };

    addMessage(userMessage);
    setInputValue("");

    // Check for crisis keywords
    if (checkForCrisisKeywords(userMessage.text)) {
      setShowSafetyModal(true);
      return;
    }

    // Show typing indicator
    setIsTyping(true);

    try {
      const botResponse = await sendMockMessage(userMessage.text);
      
      const botMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        text: botResponse,
        sender: "bot",
        timestamp: Date.now(),
      };

      addMessage(botMessage);
    } catch (error) {
      toast({
        title: "Error",
        description: "Sorry, something went wrong. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsTyping(false);
    }
  };

  const handleQuickReply = (reply: string) => {
    setInputValue(reply);
    // Auto-send after setting the value
    setTimeout(() => handleSendMessage(), 100);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const defaultQuickReplies = [
    "I feel anxious",
    "I'm stressed", 
    "I need support",
    "Tell me about breathing exercises"
  ];

  const allQuickReplies = [...defaultQuickReplies, ...customQuickReplies];

  const addCustomQuickReply = (reply: string) => {
    if (!customQuickReplies.includes(reply) && reply.trim().length > 0) {
      const updated = [...customQuickReplies, reply.trim()];
      setCustomQuickReplies(updated);
      localStorage.setItem("customQuickReplies", JSON.stringify(updated));
    }
  };

  const removeCustomQuickReply = (reply: string) => {
    const updated = customQuickReplies.filter(r => r !== reply);
    setCustomQuickReplies(updated);
    localStorage.setItem("customQuickReplies", JSON.stringify(updated));
  };

  const handleClearHistory = () => {
    clearHistory();
    const profile = getUserProfile();
    const userName = profile?.name || "friend";
    const hour = new Date().getHours();
    let greeting = "Hello";
    
    if (hour < 12) greeting = "Good morning";
    else if (hour < 17) greeting = "Good afternoon";
    else greeting = "Good evening";

    const welcomeMessage: ChatMessage = {
      id: "welcome",
      text: `${greeting}, ${userName}! I'm MindMate, your supportive companion. How are you feeling today?`,
      sender: "bot",
      timestamp: Date.now(),
    };
    addMessage(welcomeMessage);
    toast({
      title: "Chat History Cleared",
      description: "Starting fresh with a new conversation.",
    });
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden">
        {/* Chat Header */}
        <div className="bg-gradient-to-r from-teal-500 to-teal-600 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
                </svg>
              </div>
              <div>
                <h2 className="text-white font-semibold text-lg">MindMate Assistant</h2>
                <p className="text-teal-100 text-sm">Here to listen and support you</p>
              </div>
            </div>
            <button
              onClick={() => setLocation('/')}
              className="text-white/80 hover:text-white transition-colors duration-300 ease-in-out"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Chat Messages */}
        <div className="h-96 overflow-y-auto p-6 space-y-4 bg-gray-50 dark:bg-gray-900 chat-scrollbar">
          {chatHistory.map((message: ChatMessage) => (
            <MessageBubble key={message.id} message={message} />
          ))}
          
          {/* Typing Indicator */}
          {isTyping && (
            <div className="flex justify-start animate-fade-in">
              <div className="bg-white dark:bg-gray-800 rounded-2xl rounded-bl-md px-4 py-3 shadow-md border border-gray-100 dark:border-gray-700">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-ping"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-ping" style={{animationDelay: '0.2s'}}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-ping" style={{animationDelay: '0.4s'}}></div>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Reply Chips */}
        <div className="px-6 py-3 bg-white dark:bg-gray-800 border-t border-gray-100 dark:border-gray-700">
          <div className="flex flex-wrap gap-2 mb-2">
            {allQuickReplies.map((reply: string, index: number) => (
              <div key={index} className="flex items-center">
                <button
                  onClick={() => handleQuickReply(reply)}
                  disabled={isTyping}
                  className="bg-gray-100 dark:bg-gray-700 hover:bg-teal-100 dark:hover:bg-teal-900 text-gray-700 dark:text-gray-300 px-3 py-2 rounded-2xl text-sm transition-all duration-300 ease-in-out disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {reply}
                </button>
                {customQuickReplies.includes(reply) && (
                  <button
                    onClick={() => removeCustomQuickReply(reply)}
                    className="ml-2 text-red-400 hover:text-red-600 text-xs"
                    title="Remove custom reply"
                  >
                    ×
                  </button>
                )}
              </div>
            ))}
          </div>
          <div className="flex items-center space-x-2 text-xs text-gray-500 dark:text-gray-400">
            <span>Tip: Send a message to add it as a quick reply</span>
            <button
              onClick={handleClearHistory}
              className="text-red-400 hover:text-red-600 underline"
            >
              Clear History
            </button>
          </div>
        </div>

        {/* Chat Input */}
        <div className="p-6 bg-white dark:bg-gray-800">
          <div className="flex space-x-3">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Share what's on your mind..."
              disabled={isTyping}
              className="flex-1 px-4 py-3 rounded-2xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all duration-300 ease-in-out disabled:opacity-50"
            />
            <button
              onClick={handleSendMessage}
              disabled={!inputValue.trim() || isTyping}
              className="bg-teal-500 hover:bg-teal-600 disabled:bg-gray-300 dark:disabled:bg-gray-600 text-white px-6 py-3 rounded-2xl transition-all duration-300 ease-in-out shadow-md hover:shadow-lg disabled:cursor-not-allowed"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Safety Modal */}
      <SafetyModal 
        isOpen={showSafetyModal} 
        onClose={() => setShowSafetyModal(false)} 
      />
    </div>
  );
}
