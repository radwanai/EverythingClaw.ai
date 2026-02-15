"use client";

import { useState } from "react";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { cn } from "@/lib/utils";

const tabs = ["Profile", "AI Config", "Billing", "API Keys"];

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("Profile");

  return (
    <>
      <DashboardHeader title="Settings" />
      <div className="p-6">
        {/* Tabs */}
        <div className="flex gap-1 mb-8 bg-white/5 rounded-xl p-1 w-fit">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                "px-4 py-2 rounded-lg text-sm font-medium transition-colors",
                activeTab === tab
                  ? "bg-white/10 text-white"
                  : "text-white/30 hover:text-white/50"
              )}
            >
              {tab}
            </button>
          ))}
        </div>

        {activeTab === "Profile" && (
          <div className="max-w-xl space-y-6">
            <div>
              <label className="block text-white/40 text-xs uppercase tracking-wider mb-2">
                Name
              </label>
              <input
                type="text"
                defaultValue="Sam"
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-coral/50 transition-colors"
              />
            </div>
            <div>
              <label className="block text-white/40 text-xs uppercase tracking-wider mb-2">
                Email
              </label>
              <input
                type="email"
                defaultValue="sam@example.com"
                disabled
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white/50 text-sm"
              />
            </div>
            <div>
              <label className="block text-white/40 text-xs uppercase tracking-wider mb-2">
                Timezone
              </label>
              <select className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-coral/50 transition-colors">
                <option>America/Los_Angeles</option>
                <option>America/New_York</option>
                <option>Europe/London</option>
                <option>Asia/Tokyo</option>
              </select>
            </div>
            <button className="px-6 py-2.5 rounded-full bg-coral text-white text-sm font-semibold hover:bg-coral-glow transition-colors">
              Save Changes
            </button>
          </div>
        )}

        {activeTab === "AI Config" && (
          <div className="max-w-xl space-y-6">
            <div>
              <label className="block text-white/40 text-xs uppercase tracking-wider mb-2">
                AI Name
              </label>
              <input
                type="text"
                defaultValue="DaddyClaw"
                placeholder="Name your AI assistant"
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-coral/50 transition-colors"
              />
            </div>
            <div>
              <label className="block text-white/40 text-xs uppercase tracking-wider mb-2">
                Communication Style
              </label>
              <select className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-coral/50 transition-colors">
                <option>Casual & Friendly</option>
                <option>Professional</option>
                <option>Concise & Direct</option>
              </select>
            </div>
            <div>
              <label className="block text-white/40 text-xs uppercase tracking-wider mb-2">
                Custom System Prompt
              </label>
              <textarea
                rows={4}
                placeholder="Add custom instructions for your AI..."
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-coral/50 transition-colors resize-none"
              />
            </div>
            <button className="px-6 py-2.5 rounded-full bg-coral text-white text-sm font-semibold hover:bg-coral-glow transition-colors">
              Save Config
            </button>
          </div>
        )}

        {activeTab === "Billing" && (
          <div className="max-w-xl">
            <div className="glass-dark rounded-[var(--radius-card)] p-6 mb-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-white font-medium">Current Plan</h3>
                  <p className="text-coral font-[family-name:var(--font-heading)] font-bold text-2xl mt-1">
                    Starter — $29/mo
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full bg-mint/10 text-mint text-xs font-semibold">
                  Active
                </span>
              </div>
              <p className="text-white/30 text-sm mb-4">
                1 AI instance, 5 connections, 500 tasks/month
              </p>
              <button className="px-6 py-2.5 rounded-full bg-coral text-white text-sm font-semibold hover:bg-coral-glow transition-colors">
                Upgrade to Pro
              </button>
            </div>
            <div className="glass-dark rounded-[var(--radius-card)] p-6">
              <h3 className="text-white font-medium mb-4">Payment Method</h3>
              <p className="text-white/30 text-sm">
                No payment method on file. Add one to continue after your trial.
              </p>
              <button className="mt-4 px-4 py-2 rounded-lg bg-white/5 text-white/60 text-sm hover:bg-white/10 transition-colors">
                Add Payment Method
              </button>
            </div>
          </div>
        )}

        {activeTab === "API Keys" && (
          <div className="max-w-xl">
            <div className="glass-dark rounded-[var(--radius-card)] p-6">
              <h3 className="text-white font-medium mb-2">API Access</h3>
              <p className="text-white/30 text-sm mb-4">
                Use your API key to interact with your DaddyClaw AI
                programmatically.
              </p>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value="dc_sk_••••••••••••••••••••••••"
                  disabled
                  className="flex-1 px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white/50 text-sm font-mono"
                />
                <button className="px-4 py-3 rounded-xl bg-white/5 text-white/60 text-sm hover:bg-white/10 transition-colors">
                  Copy
                </button>
              </div>
              <button className="mt-4 text-coral text-sm hover:underline">
                Regenerate Key
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
