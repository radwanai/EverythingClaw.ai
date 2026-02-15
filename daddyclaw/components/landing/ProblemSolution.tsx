"use client";

import { motion } from "framer-motion";
import { X, Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { DIY_PAIN_POINTS, DADDYCLAW_BENEFITS } from "@/lib/constants";

export function ProblemSolution() {
  return (
    <section className="py-24 md:py-32">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-[family-name:var(--font-heading)] font-bold text-3xl md:text-5xl tracking-tight mb-4">
            OpenClaw is incredible.
            <br />
            Setting it up shouldn&apos;t be.
          </h2>
          <p className="max-w-2xl mx-auto text-dim text-lg">
            OpenClaw requires a server, CLI tools, API keys, tunnels, and
            patience. DaddyClaw removes all that friction.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {/* DIY Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-card border border-line rounded-[var(--radius-card)] p-8"
          >
            <div className="text-sm font-semibold uppercase tracking-widest text-dim mb-6">
              OpenClaw DIY
            </div>
            <div className="space-y-4">
              {DIY_PAIN_POINTS.map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 w-5 h-5 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
                    <X size={12} className="text-red-500" />
                  </span>
                  <span className="text-dim">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* DaddyClaw Column */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-ink text-white rounded-[var(--radius-card)] p-8"
          >
            <div className="text-sm font-semibold uppercase tracking-widest text-white/50 mb-6">
              DaddyClaw
            </div>
            <div className="space-y-4">
              {DADDYCLAW_BENEFITS.map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 w-5 h-5 rounded-full bg-mint/20 flex items-center justify-center flex-shrink-0">
                    <Check size={12} className="text-mint" />
                  </span>
                  <span className="text-white/80">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
