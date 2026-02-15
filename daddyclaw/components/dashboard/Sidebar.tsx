"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import {
  LayoutDashboard,
  MessageSquare,
  Link2,
  Repeat,
  Puzzle,
  Settings,
  ChevronLeft,
  Mail,
  Calendar,
  Plane,
  FileText,
  User,
  Key,
} from "lucide-react";
import { cn } from "@/lib/utils";

const mainNav = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Chat", href: "/dashboard/chat", icon: MessageSquare },
  { label: "Connections", href: "/dashboard/connections", icon: Link2 },
  { label: "Automations", href: "/dashboard/automations", icon: Repeat },
];

const skillsNav = [
  { label: "Email Manager", href: "/dashboard/skills?s=email", icon: Mail },
  { label: "Calendar", href: "/dashboard/skills?s=calendar", icon: Calendar },
  { label: "Travel", href: "/dashboard/skills?s=travel", icon: Plane },
  { label: "Reports", href: "/dashboard/skills?s=reports", icon: FileText },
];

const settingsNav = [
  { label: "Profile", href: "/dashboard/settings", icon: User },
  { label: "API Keys", href: "/dashboard/settings?tab=api", icon: Key },
];

export function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={cn(
        "hidden md:flex flex-col bg-ink border-r border-white/5 transition-all duration-300",
        collapsed ? "w-16" : "w-56"
      )}
    >
      {/* Logo */}
      <div className="flex items-center gap-2 px-4 h-16 border-b border-white/5">
        <span className="w-8 h-8 bg-coral rounded-full flex items-center justify-center text-sm flex-shrink-0">
          🦞
        </span>
        {!collapsed && (
          <span className="text-white font-[family-name:var(--font-heading)] font-bold text-sm">
            DaddyClaw
          </span>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className={cn(
            "ml-auto text-white/30 hover:text-white/60 transition-colors",
            collapsed && "ml-0"
          )}
        >
          <ChevronLeft
            size={16}
            className={cn("transition-transform", collapsed && "rotate-180")}
          />
        </button>
      </div>

      {/* Main Nav */}
      <nav className="flex-1 px-2 py-4 space-y-1">
        {mainNav.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors",
                isActive
                  ? "bg-coral/10 text-coral font-medium"
                  : "text-white/40 hover:text-white/70 hover:bg-white/5"
              )}
            >
              <item.icon size={18} className="flex-shrink-0" />
              {!collapsed && <span>{item.label}</span>}
            </Link>
          );
        })}

        {/* Skills Section */}
        {!collapsed && (
          <div className="pt-4">
            <div className="px-3 pb-2 text-[10px] uppercase tracking-widest text-white/20">
              Skills
            </div>
            {skillsNav.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-white/30 hover:text-white/60 hover:bg-white/5 transition-colors"
              >
                <item.icon size={16} className="flex-shrink-0" />
                <span>{item.label}</span>
              </Link>
            ))}
          </div>
        )}

        {/* Settings Section */}
        {!collapsed && (
          <div className="pt-4">
            <div className="px-3 pb-2 text-[10px] uppercase tracking-widest text-white/20">
              Settings
            </div>
            {settingsNav.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-white/30 hover:text-white/60 hover:bg-white/5 transition-colors"
              >
                <item.icon size={16} className="flex-shrink-0" />
                <span>{item.label}</span>
              </Link>
            ))}
          </div>
        )}
      </nav>

      {/* Plan Badge */}
      {!collapsed && (
        <div className="px-4 py-4 border-t border-white/5">
          <div className="px-3 py-2 rounded-lg bg-coral/10 text-coral text-xs font-semibold text-center">
            Starter Plan
          </div>
        </div>
      )}
    </aside>
  );
}
