"use client";

import { motion } from "framer-motion";
import {
  Mail,
  MessageSquare,
  Brain,
  Globe,
  Zap,
  Plug,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { FEATURES } from "@/lib/constants";

const iconMap: Record<string, React.ElementType> = {
  Mail,
  MessageSquare,
  Brain,
  Globe,
  Zap,
  Plug,
};

const iconColorMap: Record<string, string> = {
  Mail: "bg-coral/10 text-coral",
  MessageSquare: "bg-mint/10 text-mint",
  Brain: "bg-sea/10 text-sea",
  Globe: "bg-gold/10 text-gold",
  Zap: "bg-coral/10 text-coral",
  Plug: "bg-mint/10 text-mint",
};

export function Features() {
  return (
    <section id="features" className="py-24 md:py-32">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-[family-name:var(--font-heading)] font-bold text-3xl md:text-5xl tracking-tight mb-4">
            Everything OpenClaw does.
            <br />
            None of the headaches.
          </h2>
          <p className="max-w-2xl mx-auto text-dim text-lg">
            Full OpenClaw power — email, calendar, browsing, files, automations
            — all through a simple dashboard.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {FEATURES.map((feature, i) => {
            const Icon = iconMap[feature.icon];
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="group bg-card border border-line rounded-[var(--radius-card)] p-7 hover:-translate-y-1 hover:border-coral/30 hover:shadow-lg hover:shadow-coral/5 transition-all duration-300"
              >
                <div
                  className={`inline-flex items-center justify-center w-12 h-12 rounded-xl mb-5 ${iconColorMap[feature.icon]}`}
                >
                  <Icon size={22} />
                </div>
                <h3 className="font-[family-name:var(--font-heading)] font-semibold text-lg mb-2">
                  {feature.title}
                </h3>
                <p className="text-dim text-sm leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
