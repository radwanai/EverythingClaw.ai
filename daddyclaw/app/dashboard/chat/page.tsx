"use client";

import { useState } from "react";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { MessageBubble } from "@/components/chat/MessageBubble";
import { ChatInput } from "@/components/chat/ChatInput";
import { ConversationList } from "@/components/chat/ConversationList";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

const initialMessages: ChatMessage[] = [
  {
    role: "assistant",
    content:
      "Hey! I'm your DaddyClaw assistant. I can help you with emails, calendar, browsing, automations, and more. What can I do for you?",
  },
];

export default function ChatPage() {
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = async (content: string) => {
    setMessages((prev) => [...prev, { role: "user" as const, content }]);
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant" as const,
          content:
            "I'm being set up right now — full AI responses coming soon! In the meantime, you can explore the dashboard, connect your apps, or set up automations.",
        },
      ]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="flex h-full">
      {/* Conversation Sidebar */}
      <div className="hidden lg:block w-72 border-r border-white/5">
        <ConversationList activeId="1" />
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col">
        <DashboardHeader title="Chat" />

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map((msg, i) => (
            <MessageBubble key={i} role={msg.role} content={msg.content} />
          ))}
          {isTyping && (
            <div className="flex justify-start">
              <div className="glass-dark rounded-2xl rounded-bl-sm px-4 py-3">
                <div className="flex gap-1">
                  <span className="w-2 h-2 bg-white/30 rounded-full animate-bounce" />
                  <span
                    className="w-2 h-2 bg-white/30 rounded-full animate-bounce"
                    style={{ animationDelay: "0.1s" }}
                  />
                  <span
                    className="w-2 h-2 bg-white/30 rounded-full animate-bounce"
                    style={{ animationDelay: "0.2s" }}
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Input */}
        <div className="p-4 border-t border-white/5">
          <ChatInput onSend={handleSend} disabled={isTyping} />
        </div>
      </div>
    </div>
  );
}
