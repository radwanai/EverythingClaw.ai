import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import {
  MessageSquare,
  Mail,
  Calendar,
  Music,
  Github,
  Hash,
  Lightbulb,
  FileText,
  Check,
} from "lucide-react";

const connections = [
  { name: "WhatsApp", icon: MessageSquare, connected: false, description: "Messaging via WhatsApp Business" },
  { name: "Telegram", icon: MessageSquare, connected: true, description: "Telegram Bot integration" },
  { name: "Gmail", icon: Mail, connected: true, description: "Read, draft, and send emails" },
  { name: "Google Calendar", icon: Calendar, connected: true, description: "Manage events and scheduling" },
  { name: "Slack", icon: Hash, connected: false, description: "Team messaging and notifications" },
  { name: "Discord", icon: MessageSquare, connected: false, description: "Server and DM integration" },
  { name: "Spotify", icon: Music, connected: false, description: "Music playback control" },
  { name: "GitHub", icon: Github, connected: false, description: "Repos, issues, and PRs" },
  { name: "Philips Hue", icon: Lightbulb, connected: false, description: "Smart home light control" },
  { name: "Todoist", icon: FileText, connected: false, description: "Task management sync" },
];

export default function ConnectionsPage() {
  return (
    <>
      <DashboardHeader title="Connections" />
      <div className="p-6">
        <p className="text-white/40 text-sm mb-6">
          Connect your apps to let your AI work across all your services.
          One-click OAuth — no API keys needed.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {connections.map((conn) => (
            <div
              key={conn.name}
              className="glass-dark rounded-[var(--radius-card)] p-5 flex flex-col"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center">
                  <conn.icon size={20} className="text-white/50" />
                </div>
                {conn.connected && (
                  <span className="flex items-center gap-1 text-xs text-mint">
                    <Check size={12} />
                    Connected
                  </span>
                )}
              </div>
              <h3 className="text-white font-medium text-sm mb-1">
                {conn.name}
              </h3>
              <p className="text-white/30 text-xs mb-4 flex-1">
                {conn.description}
              </p>
              <button
                className={`w-full py-2 rounded-lg text-xs font-semibold transition-colors ${
                  conn.connected
                    ? "bg-white/5 text-white/40 hover:bg-red-500/10 hover:text-red-400"
                    : "bg-coral/10 text-coral hover:bg-coral/20"
                }`}
              >
                {conn.connected ? "Disconnect" : "Connect"}
              </button>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
