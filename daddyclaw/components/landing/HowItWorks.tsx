"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { STEPS } from "@/lib/constants";

const colorMap = {
  coral: "bg-coral text-white",
  mint: "bg-mint text-white",
  gold: "bg-gold text-ink",
};

export function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-24 md:py-32 bg-ink overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-coral/5 rounded-full blur-3xl pointer-events-none" />

      <Container className="relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-[family-name:var(--font-heading)] font-bold text-3xl md:text-5xl tracking-tight text-white mb-4">
            Three steps. That&apos;s it.
          </h2>
          <p className="max-w-lg mx-auto text-white/50 text-lg">
            From signup to your first completed task in under 5 minutes.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {STEPS.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="glass-dark rounded-[var(--radius-card)] p-8"
            >
              <span
                className={`inline-flex items-center justify-center w-10 h-10 rounded-full font-[family-name:var(--font-heading)] font-bold text-sm mb-6 ${colorMap[step.color]}`}
              >
                {step.number}
              </span>
              <h3 className="font-[family-name:var(--font-heading)] font-semibold text-xl text-white mb-3">
                {step.title}
              </h3>
              <p className="text-white/50 leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
