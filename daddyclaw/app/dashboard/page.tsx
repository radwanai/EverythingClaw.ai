import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import {
  Zap,
  Mail,
  Activity,
  ArrowRight,
} from "lucide-react";

const stats = [
  { label: "Tasks Today", value: "47", icon: Zap, color: "text-mint" },
  { label: "Emails Handled", value: "23", icon: Mail, color: "text-coral" },
  { label: "Uptime", value: "99.9%", icon: Activity, color: "text-gold" },
];

const recentActivity = [
  { action: "Sent email to Sarah about lunch plans", time: "2 min ago", status: "completed" },
  { action: "Unsubscribed from 31 marketing emails", time: "15 min ago", status: "completed" },
  { action: "Added dentist appointment to calendar", time: "1 hour ago", status: "completed" },
  { action: "Compiled weekly expense report", time: "3 hours ago", status: "completed" },
  { action: "Checked in for tomorrow's flight", time: "5 hours ago", status: "completed" },
];

const quickActions = [
  "Clear inbox",
  "Summarize today",
  "Check calendar",
];

export default function DashboardPage() {
  return (
    <>
      <DashboardHeader />
      <div className="p-6 space-y-6">
        {/* Greeting */}
        <div>
          <h2 className="text-2xl font-[family-name:var(--font-heading)] font-bold">
            Good morning, Sam 👋
          </h2>
          <p className="text-white/40 text-sm mt-1">
            Your AI completed 12 tasks while you slept
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="glass-dark rounded-[var(--radius-card)] p-5"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-white/40 text-sm">{stat.label}</span>
                <stat.icon size={18} className={stat.color} />
              </div>
              <div
                className={`font-[family-name:var(--font-heading)] font-bold text-3xl ${stat.color}`}
              >
                {stat.value}
              </div>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div>
          <h3 className="text-sm text-white/40 uppercase tracking-wider font-semibold mb-3">
            Quick Actions
          </h3>
          <div className="flex flex-wrap gap-3">
            {quickActions.map((action) => (
              <button
                key={action}
                className="px-4 py-2 rounded-full glass-dark text-white/60 text-sm hover:text-white hover:bg-white/10 transition-colors"
              >
                {action}
              </button>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div>
          <h3 className="text-sm text-white/40 uppercase tracking-wider font-semibold mb-3">
            Recent Activity
          </h3>
          <div className="glass-dark rounded-[var(--radius-card)] divide-y divide-white/5">
            {recentActivity.map((item, i) => (
              <div key={i} className="flex items-center justify-between px-5 py-4">
                <div className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-mint flex-shrink-0" />
                  <span className="text-sm text-white/70">{item.action}</span>
                </div>
                <span className="text-xs text-white/30 flex-shrink-0 ml-4">
                  {item.time}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Chat prompt */}
        <a
          href="/dashboard/chat"
          className="block glass-dark rounded-[var(--radius-card)] p-5 hover:bg-white/[0.06] transition-colors group"
        >
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-white/80 font-medium">Talk to your AI</h3>
              <p className="text-white/30 text-sm">
                Ask anything or give a task...
              </p>
            </div>
            <ArrowRight
              size={20}
              className="text-white/20 group-hover:text-coral group-hover:translate-x-1 transition-all"
            />
          </div>
        </a>
      </div>
    </>
  );
}
