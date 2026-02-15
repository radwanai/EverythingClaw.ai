"use client";

import { cn } from "@/lib/utils";

interface MessageBubbleProps {
  role: "user" | "assistant";
  content: string;
  timestamp?: string;
}

export function MessageBubble({ role, content, timestamp }: MessageBubbleProps) {
  return (
    <div
      className={cn("flex", role === "user" ? "justify-end" : "justify-start")}
    >
      <div
        className={cn(
          "max-w-[75%] px-4 py-3 text-sm leading-relaxed",
          role === "user"
            ? "bg-coral/20 text-white/90 rounded-2xl rounded-br-sm"
            : "glass-dark text-white/70 rounded-2xl rounded-bl-sm"
        )}
      >
        {content}
        {timestamp && (
          <div className="text-[10px] text-white/20 mt-1 text-right">
            {timestamp}
          </div>
        )}
      </div>
    </div>
  );
}
