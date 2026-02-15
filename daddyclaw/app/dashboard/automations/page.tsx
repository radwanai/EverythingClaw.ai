"use client";

import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { Plus, Play, Pause } from "lucide-react";

const automations = [
  {
    name: "Morning Briefing",
    description: "Summarize emails + calendar + weather",
    schedule: "Daily at 7:00 AM",
    lastRun: "Today, 7:00 AM",
    enabled: true,
  },
  {
    name: "Weekly Report",
    description: "Compile week's activities into a summary",
    schedule: "Every Friday at 5:00 PM",
    lastRun: "Last Friday",
    enabled: true,
  },
  {
    name: "Email Cleanup",
    description: "Archive old newsletters and promotions",
    schedule: "Daily at midnight",
    lastRun: "Today, 12:00 AM",
    enabled: false,
  },
  {
    name: "Flight Check-in",
    description: "Auto check-in 24hrs before any flight",
    schedule: "Event-based",
    lastRun: "Never",
    enabled: true,
  },
];

export default function AutomationsPage() {
  return (
    <>
      <DashboardHeader title="Automations" />
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <p className="text-white/40 text-sm">
            Set up recurring tasks and event-based triggers for your AI.
          </p>
          <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-coral text-white text-sm font-semibold hover:bg-coral-glow transition-colors">
            <Plus size={16} />
            New Automation
          </button>
        </div>

        <div className="space-y-3">
          {automations.map((auto) => (
            <div
              key={auto.name}
              className="glass-dark rounded-[var(--radius-card)] p-5 flex items-center justify-between"
            >
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-1">
                  <h3 className="text-white font-medium text-sm">
                    {auto.name}
                  </h3>
                  <span
                    className={`text-[10px] px-2 py-0.5 rounded-full ${
                      auto.enabled
                        ? "bg-mint/10 text-mint"
                        : "bg-white/5 text-white/30"
                    }`}
                  >
                    {auto.enabled ? "Active" : "Paused"}
                  </span>
                </div>
                <p className="text-white/30 text-xs mb-2">
                  {auto.description}
                </p>
                <div className="flex items-center gap-4 text-[10px] text-white/20">
                  <span>{auto.schedule}</span>
                  <span>Last: {auto.lastRun}</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-white/30 hover:text-white/60 hover:bg-white/10 transition-colors">
                  <Play size={14} />
                </button>
                <button
                  className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
                    auto.enabled
                      ? "bg-mint/10 text-mint hover:bg-mint/20"
                      : "bg-white/5 text-white/30 hover:bg-white/10"
                  }`}
                >
                  {auto.enabled ? <Pause size={14} /> : <Play size={14} />}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
