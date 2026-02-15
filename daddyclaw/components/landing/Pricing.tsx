"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PRICING_PLANS } from "@/lib/constants";

export function Pricing() {
  return (
    <section id="pricing" className="py-24 md:py-32">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-[family-name:var(--font-heading)] font-bold text-3xl md:text-5xl tracking-tight mb-4">
            Simple pricing. No surprise bills.
          </h2>
          <p className="max-w-lg mx-auto text-dim text-lg">
            We bundle the AI, hosting, and all integrations. You just pay one
            flat price.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto items-start">
          {PRICING_PLANS.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`relative rounded-[var(--radius-card)] p-8 ${
                plan.featured
                  ? "bg-card border-2 border-coral shadow-xl shadow-coral/10 md:scale-105"
                  : "bg-card border border-line"
              }`}
            >
              {plan.featured && "badge" in plan && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-coral text-white text-xs font-semibold rounded-full">
                  {plan.badge}
                </span>
              )}

              <div className="mb-6">
                <h3 className="font-[family-name:var(--font-heading)] font-semibold text-xl mb-1">
                  {plan.name}
                </h3>
                <p className="text-dim text-sm">{plan.description}</p>
              </div>

              <div className="mb-6">
                <span className="font-[family-name:var(--font-heading)] font-extrabold text-4xl">
                  ${plan.price}
                </span>
                <span className="text-dim text-sm">/mo</span>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <Check
                      size={16}
                      className={`mt-0.5 flex-shrink-0 ${
                        plan.featured ? "text-coral" : "text-mint"
                      }`}
                    />
                    <span className="text-sm text-dim">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                variant={plan.featured ? "primary" : "outline"}
                className="w-full"
              >
                {plan.cta}
              </Button>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
