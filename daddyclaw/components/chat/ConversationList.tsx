"use client";

import { Plus, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface Conversation {
  id: string;
  title: string;
  preview: string;
  time: string;
}

const mockConversations: Conversation[] = [
  {
    id: "1",
    title: "Email cleanup",
    preview: "Unsubscribed from 31 senders...",
    time: "2 min ago",
  },
  {
    id: "2",
    title: "Restaurant booking",
    preview: "Bestia confirmed — table for 2...",
    time: "15 min ago",
  },
  {
    id: "3",
    title: "Weekly report",
    preview: "Here's your weekly summary...",
    time: "Yesterday",
  },
];

interface ConversationListProps {
  activeId?: string;
  onSelect?: (id: string) => void;
}

export function ConversationList({ activeId, onSelect }: ConversationListProps) {
  return (
    <div className="h-full flex flex-col">
      <div className="p-3">
        <button className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl glass-dark text-white/60 text-sm hover:text-white hover:bg-white/10 transition-colors">
          <Plus size={16} />
          New Chat
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-2 space-y-1">
        {mockConversations.map((conv) => (
          <button
            key={conv.id}
            onClick={() => onSelect?.(conv.id)}
            className={cn(
              "w-full text-left px-3 py-3 rounded-lg transition-colors",
              activeId === conv.id
                ? "bg-coral/10 text-white"
                : "text-white/40 hover:bg-white/5 hover:text-white/60"
            )}
          >
            <div className="flex items-center gap-2 mb-1">
              <MessageCircle size={14} className="flex-shrink-0" />
              <span className="text-sm font-medium truncate">{conv.title}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs opacity-60 truncate">{conv.preview}</span>
              <span className="text-[10px] opacity-40 flex-shrink-0 ml-2">
                {conv.time}
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
