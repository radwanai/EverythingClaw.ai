"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function CTA() {
  return (
    <section className="relative py-24 md:py-32 bg-ink overflow-hidden">
      {/* Background glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-coral/5 rounded-full blur-3xl pointer-events-none" />

      <Container className="relative text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-[family-name:var(--font-heading)] font-bold text-3xl md:text-5xl tracking-tight text-white mb-4">
            Your AI is waiting.
          </h2>
          <p className="max-w-md mx-auto text-white/50 text-lg mb-10">
            Start your 14-day free trial. No credit card. Cancel anytime.
          </p>
          <Button size="lg" className="group">
            Get Started Free
            <ArrowRight
              size={18}
              className="ml-2 group-hover:translate-x-1 transition-transform"
            />
          </Button>
        </motion.div>
      </Container>
    </section>
  );
}
