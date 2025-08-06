import { ChatMessage } from "@/lib/types";

interface MessageBubbleProps {
  message: ChatMessage;
}

export default function MessageBubble({ message }: MessageBubbleProps) {
  const { text, sender, timestamp } = message;
  const isUser = sender === 'user';
  
  const formatTime = (timestamp: number) => {
    return new Date(timestamp).toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} animate-fade-in`}>
      <div className={`max-w-md px-4 py-3 shadow-md ${
        isUser 
          ? 'bg-teal-500 text-white rounded-2xl rounded-br-md' 
          : 'bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 rounded-2xl rounded-bl-md border border-gray-100 dark:border-gray-700'
      }`}>
        <p className="break-words">{text}</p>
        <span className={`text-xs opacity-70 block mt-1 ${
          isUser ? 'text-teal-100' : 'text-gray-500 dark:text-gray-400'
        }`}>
          {formatTime(timestamp)}
        </span>
      </div>
    </div>
  );
}
