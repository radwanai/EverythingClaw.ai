"use client";

import { Bell, Search } from "lucide-react";

export function DashboardHeader({ title }: { title?: string }) {
  return (
    <header className="h-16 border-b border-white/5 flex items-center justify-between px-6">
      <div>
        {title && (
          <h1 className="text-white font-[family-name:var(--font-heading)] font-semibold text-lg">
            {title}
          </h1>
        )}
      </div>
      <div className="flex items-center gap-4">
        <button className="text-white/30 hover:text-white/60 transition-colors">
          <Search size={18} />
        </button>
        <button className="relative text-white/30 hover:text-white/60 transition-colors">
          <Bell size={18} />
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-coral rounded-full" />
        </button>
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-coral to-gold flex items-center justify-center text-white text-xs font-bold">
          S
        </div>
      </div>
    </header>
  );
}
