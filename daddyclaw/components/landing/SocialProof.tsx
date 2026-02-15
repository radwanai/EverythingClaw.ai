"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { STATS } from "@/lib/constants";

export function SocialProof() {
  return (
    <section className="py-12 border-y border-line">
      <Container>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4"
        >
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="text-center"
            >
              <div className="font-[family-name:var(--font-heading)] font-extrabold text-3xl md:text-4xl text-ink mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-dim font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
