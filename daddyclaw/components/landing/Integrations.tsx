"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { INTEGRATIONS } from "@/lib/constants";

export function Integrations() {
  return (
    <section className="py-24 md:py-32 border-y border-line">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="font-[family-name:var(--font-heading)] font-bold text-3xl md:text-5xl tracking-tight mb-4">
            Connects to everything you already use
          </h2>
          <p className="max-w-lg mx-auto text-dim text-lg">
            One-click sign-in. We handle the APIs.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto"
        >
          {INTEGRATIONS.map((item, i) => (
            <motion.span
              key={item.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.03 }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-card border border-line text-sm font-medium hover:border-coral hover:text-coral hover:-translate-y-0.5 transition-all duration-200 cursor-default"
            >
              <span>{item.emoji}</span>
              {item.name}
            </motion.span>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
