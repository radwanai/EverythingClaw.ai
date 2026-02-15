"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { DASHBOARD_CHAT_MESSAGES } from "@/lib/constants";

const sidebarItems = [
  { label: "Dashboard", active: true },
  { label: "Chat", active: false },
  { label: "Connections", active: false },
  { label: "Automations", active: false },
];

const skillItems = ["Email Manager", "Calendar", "Travel", "Reports"];
const settingsItems = ["Profile", "API Keys"];

const statCards = [
  { label: "Tasks Today", value: "47", color: "text-mint" },
  { label: "Emails Handled", value: "23", color: "text-coral" },
  { label: "Uptime", value: "99.9%", color: "text-gold" },
];

export function DashboardPreview() {
  return (
    <section className="py-24 md:py-32">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="font-[family-name:var(--font-heading)] font-bold text-3xl md:text-5xl tracking-tight mb-4">
            Your command center
          </h2>
          <p className="max-w-lg mx-auto text-dim text-lg">
            Everything your AI does, in one beautiful dashboard.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="max-w-5xl mx-auto"
        >
          {/* Window Chrome */}
          <div className="bg-ink rounded-t-2xl border border-white/10 overflow-hidden">
            {/* Title Bar */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5">
              <div className="flex gap-1.5">
                <span className="w-3 h-3 rounded-full bg-red-500" />
                <span className="w-3 h-3 rounded-full bg-yellow-500" />
                <span className="w-3 h-3 rounded-full bg-green-500" />
              </div>
              <div className="flex-1 text-center">
                <span className="inline-block px-4 py-1 rounded-md bg-white/5 text-white/40 text-xs">
                  app.daddyclaw.com/dashboard
                </span>
              </div>
            </div>

            {/* Dashboard Content */}
            <div className="flex min-h-[420px]">
              {/* Sidebar */}
              <div className="hidden md:block w-52 border-r border-white/5 p-4">
                <div className="flex items-center gap-2 mb-6">
                  <span className="w-7 h-7 bg-coral rounded-full flex items-center justify-center text-xs">
                    🦞
                  </span>
                  <span className="text-white font-semibold text-sm">
                    DaddyClaw
                  </span>
                </div>

                <div className="space-y-1 mb-6">
                  {sidebarItems.map((item) => (
                    <div
                      key={item.label}
                      className={`px-3 py-2 rounded-lg text-sm ${
                        item.active
                          ? "bg-coral/10 text-coral font-medium"
                          : "text-white/40 hover:text-white/60"
                      }`}
                    >
                      {item.label}
                    </div>
                  ))}
                </div>

                <div className="text-[10px] uppercase tracking-widest text-white/20 px-3 mb-2">
                  Skills
                </div>
                <div className="space-y-1 mb-6">
                  {skillItems.map((item) => (
                    <div
                      key={item}
                      className="px-3 py-1.5 text-white/30 text-xs"
                    >
                      {item}
                    </div>
                  ))}
                </div>

                <div className="text-[10px] uppercase tracking-widest text-white/20 px-3 mb-2">
                  Settings
                </div>
                <div className="space-y-1">
                  {settingsItems.map((item) => (
                    <div
                      key={item}
                      className="px-3 py-1.5 text-white/30 text-xs"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              {/* Main Content */}
              <div className="flex-1 p-6 overflow-hidden">
                <div className="mb-6">
                  <h3 className="text-white text-lg font-semibold">
                    Good morning, Sam 👋
                  </h3>
                  <p className="text-white/40 text-sm">
                    Your AI completed 12 tasks while you slept
                  </p>
                </div>

                {/* Stat Cards */}
                <div className="grid grid-cols-3 gap-3 mb-6">
                  {statCards.map((card) => (
                    <div
                      key={card.label}
                      className="glass-dark rounded-xl p-4"
                    >
                      <div className="text-white/40 text-xs mb-1">
                        {card.label}
                      </div>
                      <div
                        className={`font-[family-name:var(--font-heading)] font-bold text-2xl ${card.color}`}
                      >
                        {card.value}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Chat Preview */}
                <div className="space-y-3">
                  {DASHBOARD_CHAT_MESSAGES.map((msg, i) => (
                    <div
                      key={i}
                      className={`flex ${
                        msg.role === "user" ? "justify-end" : "justify-start"
                      }`}
                    >
                      <div
                        className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-xs leading-relaxed ${
                          msg.role === "user"
                            ? "bg-coral/20 text-white/90 rounded-br-sm"
                            : "glass-dark text-white/70 rounded-bl-sm"
                        }`}
                      >
                        {msg.content}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Chat Input */}
                <div className="mt-4 flex items-center gap-2 glass-dark rounded-xl px-4 py-3">
                  <span className="text-white/20 text-xs flex-1">
                    Message your AI...
                  </span>
                  <div className="w-6 h-6 rounded-full bg-coral/20 flex items-center justify-center">
                    <span className="text-coral text-xs">↑</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom shadow */}
          <div className="h-8 bg-gradient-to-b from-ink/50 to-transparent rounded-b-2xl" />
        </motion.div>
      </Container>
    </section>
  );
}
