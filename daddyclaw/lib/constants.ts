export const SITE = {
  name: "DaddyClaw",
  tagline: "Your Personal AI. No Setup. No Servers.",
  url: "https://daddyclaw.com",
  description:
    "OpenClaw is the most powerful personal AI assistant ever built. We host it for you — just sign in your apps and start talking.",
};

export const NAV_LINKS = [
  { label: "How It Works", href: "#how-it-works" },
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export const STATS = [
  { value: "50+", label: "Integrations" },
  { value: "24/7", label: "Always On" },
  { value: "5 min", label: "To First Task" },
  { value: "100%", label: "Hosted For You" },
];

export const DIY_PAIN_POINTS = [
  "Install Node.js 22+ and npm",
  "Get your own server or Mac Mini",
  "Set up Cloudflare tunnels",
  "Configure API keys for each provider",
  "Connect WhatsApp via QR pairing",
  "Debug gateway issues in terminal",
  "Manage updates and security yourself",
];

export const DADDYCLAW_BENEFITS = [
  "Sign up with Google or email",
  "Connect your apps with one click",
  "Your AI is live in under 5 minutes",
  "We handle all the APIs and hosting",
  "WhatsApp, Telegram, Slack — just tap",
  "Visual dashboard, no terminal ever",
  "Auto-updates, monitoring, backups",
];

export const STEPS = [
  {
    number: "01",
    title: "Create your account",
    description:
      "Sign up with Google, Apple, or email. No credit card needed. Your dedicated AI instance spins up automatically.",
    color: "coral" as const,
  },
  {
    number: "02",
    title: "Connect your apps",
    description:
      "One-click OAuth for Gmail, Calendar, WhatsApp, Telegram, Slack, Spotify, GitHub. No API keys to find.",
    color: "mint" as const,
  },
  {
    number: "03",
    title: "Start talking",
    description:
      'Message your AI from any connected app. "Clear my inbox." "Schedule lunch with Sarah." "Check me in for my flight." Done.',
    color: "gold" as const,
  },
];

export const FEATURES = [
  {
    icon: "Mail",
    title: "Email & Calendar",
    description:
      "Reads, drafts, sends emails. Manages calendar, finds free slots, sends invites.",
  },
  {
    icon: "MessageSquare",
    title: "Any Chat App",
    description:
      "WhatsApp, Telegram, Discord, Slack, iMessage. Same assistant, every platform.",
  },
  {
    icon: "Brain",
    title: "Persistent Memory",
    description:
      "Remembers everything. Preferences, projects, people. Gets smarter every day.",
  },
  {
    icon: "Globe",
    title: "Web Browsing",
    description:
      "Browses the web, fills forms, books reservations, extracts data from any page.",
  },
  {
    icon: "Zap",
    title: "Automations & Cron",
    description:
      "Schedule recurring tasks. Daily briefings, weekly reports, flight check-ins. 24/7.",
  },
  {
    icon: "Plug",
    title: "500+ Skills",
    description:
      "Pre-installed skills from ClawHub marketplace. Spotify, smart home, fitness, and more.",
  },
];

export const INTEGRATIONS = [
  { name: "WhatsApp", emoji: "💬" },
  { name: "Telegram", emoji: "✈️" },
  { name: "Discord", emoji: "🎮" },
  { name: "Gmail", emoji: "📧" },
  { name: "Google Calendar", emoji: "📅" },
  { name: "Slack", emoji: "💼" },
  { name: "Spotify", emoji: "🎵" },
  { name: "GitHub", emoji: "🐙" },
  { name: "Philips Hue", emoji: "💡" },
  { name: "Obsidian", emoji: "📝" },
  { name: "Twitter/X", emoji: "🐦" },
  { name: "iMessage", emoji: "💬" },
  { name: "WHOOP", emoji: "⌚" },
  { name: "Todoist", emoji: "✅" },
  { name: "Signal", emoji: "🔒" },
  { name: "Google Drive", emoji: "📁" },
];

export const PRICING_PLANS = [
  {
    name: "Starter",
    price: 29,
    description: "For getting started with your personal AI",
    features: [
      "1 AI instance (always on)",
      "5 app connections",
      "500 tasks / month",
      "Persistent memory",
      "Web dashboard",
      "Email & chat support",
    ],
    cta: "Start Free Trial",
    featured: false,
  },
  {
    name: "Pro",
    price: 79,
    description: "For power users who want it all",
    features: [
      "1 AI instance (priority compute)",
      "Unlimited app connections",
      "Unlimited tasks",
      "Browser automation",
      "Custom automations & cron",
      "ClawHub skill marketplace",
      "Priority support",
    ],
    cta: "Start Free Trial",
    featured: true,
    badge: "Most Popular",
  },
  {
    name: "Team",
    price: 199,
    description: "For teams that run on AI",
    features: [
      "3 AI instances",
      "Shared team memory",
      "Unlimited everything",
      "Admin dashboard",
      "Custom skills development",
      "Dedicated support",
    ],
    cta: "Contact Sales",
    featured: false,
  },
];

export const FAQ_ITEMS = [
  {
    question: "What exactly is DaddyClaw?",
    answer:
      "DaddyClaw is a hosted version of OpenClaw — the most powerful open-source personal AI assistant. We run the servers, handle the APIs, and manage all the infrastructure. You get the same powerful AI assistant without any technical setup.",
  },
  {
    question: "Do I need to set up a server or install anything?",
    answer:
      "No. No server, no terminal, no API keys. You connect your apps through our visual dashboard and start messaging your AI immediately. Everything runs in the cloud.",
  },
  {
    question: "Is my data private?",
    answer:
      "Yes. Each user gets an isolated container. We don't train on your data and we don't share it with anyone. You can export or delete all your data at any time.",
  },
  {
    question: "Which AI model powers it?",
    answer:
      "Claude by Anthropic is the default model. Pro and Team plans can switch to GPT-4 or other models. All API costs are included in your subscription — no surprise bills.",
  },
  {
    question: "Can I still use OpenClaw's open-source skills?",
    answer:
      "Yes! You get full access to the ClawHub marketplace with hundreds of community-built skills. Install them with one click. Team plans also get custom skill development.",
  },
  {
    question: "How is this different from ChatGPT or other AI tools?",
    answer:
      "ChatGPT is a chatbot. DaddyClaw actually does things — sends emails, manages your calendar, browses the web, controls smart home devices, runs automations 24/7, and remembers everything about you. It's a digital employee, not just a conversation partner.",
  },
];

export const DASHBOARD_CHAT_MESSAGES = [
  {
    role: "user" as const,
    content: "Unsubscribe me from all marketing emails from last month",
  },
  {
    role: "assistant" as const,
    content:
      "Found 34 marketing emails from the last 30 days. I've unsubscribed from 31 senders and flagged 3 that look important for your review. Want me to show you the flagged ones?",
  },
  {
    role: "user" as const,
    content:
      "Nah just handle it. Also book me a table for 2 at Bestia tonight 7pm",
  },
  {
    role: "assistant" as const,
    content:
      "Done and done. Bestia confirmed — table for 2 at 7pm tonight. Added to your calendar. I also unsubscribed from the last 3. Your inbox is clean.",
  },
];
