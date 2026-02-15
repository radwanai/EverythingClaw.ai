import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { Download, Star, Check } from "lucide-react";

const skills = [
  {
    name: "Email Manager",
    description: "Smart email triage, auto-categorize, draft replies",
    installed: true,
    rating: 4.9,
    installs: "12k",
    category: "Productivity",
  },
  {
    name: "Calendar Pro",
    description: "Find free slots, schedule meetings, send invites",
    installed: true,
    rating: 4.8,
    installs: "9.5k",
    category: "Productivity",
  },
  {
    name: "Travel Assistant",
    description: "Flight tracking, hotel booking, check-in automation",
    installed: true,
    rating: 4.7,
    installs: "6.2k",
    category: "Travel",
  },
  {
    name: "Smart Home Control",
    description: "Control Hue lights, thermostats, and other devices",
    installed: false,
    rating: 4.5,
    installs: "3.1k",
    category: "Smart Home",
  },
  {
    name: "Expense Tracker",
    description: "Track spending, categorize expenses, weekly reports",
    installed: false,
    rating: 4.6,
    installs: "4.8k",
    category: "Finance",
  },
  {
    name: "Social Media Manager",
    description: "Post to Twitter/X, schedule content, track engagement",
    installed: false,
    rating: 4.3,
    installs: "2.4k",
    category: "Social",
  },
  {
    name: "Fitness Tracker",
    description: "Sync WHOOP data, workout summaries, health insights",
    installed: false,
    rating: 4.4,
    installs: "1.8k",
    category: "Health",
  },
  {
    name: "Code Assistant",
    description: "GitHub integration, PR reviews, issue management",
    installed: false,
    rating: 4.7,
    installs: "5.1k",
    category: "Developer",
  },
];

export default function SkillsPage() {
  return (
    <>
      <DashboardHeader title="Skills Marketplace" />
      <div className="p-6">
        <p className="text-white/40 text-sm mb-6">
          Browse and install skills from ClawHub to extend your AI&apos;s capabilities.
        </p>

        {/* Category filters */}
        <div className="flex flex-wrap gap-2 mb-6">
          {["All", "Productivity", "Travel", "Smart Home", "Finance", "Social", "Health", "Developer"].map(
            (cat) => (
              <button
                key={cat}
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  cat === "All"
                    ? "bg-coral/10 text-coral"
                    : "bg-white/5 text-white/30 hover:bg-white/10 hover:text-white/50"
                }`}
              >
                {cat}
              </button>
            )
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {skills.map((skill) => (
            <div
              key={skill.name}
              className="glass-dark rounded-[var(--radius-card)] p-5 flex flex-col"
            >
              <div className="flex items-start justify-between mb-3">
                <span className="text-xs px-2 py-0.5 rounded-full bg-white/5 text-white/30">
                  {skill.category}
                </span>
                {skill.installed && (
                  <span className="flex items-center gap-1 text-xs text-mint">
                    <Check size={10} />
                    Installed
                  </span>
                )}
              </div>
              <h3 className="text-white font-medium text-sm mb-1">
                {skill.name}
              </h3>
              <p className="text-white/30 text-xs mb-4 flex-1">
                {skill.description}
              </p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3 text-[10px] text-white/20">
                  <span className="flex items-center gap-1">
                    <Star size={10} className="text-gold" />
                    {skill.rating}
                  </span>
                  <span className="flex items-center gap-1">
                    <Download size={10} />
                    {skill.installs}
                  </span>
                </div>
                <button
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                    skill.installed
                      ? "bg-white/5 text-white/30 hover:text-red-400"
                      : "bg-coral/10 text-coral hover:bg-coral/20"
                  }`}
                >
                  {skill.installed ? "Remove" : "Install"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
