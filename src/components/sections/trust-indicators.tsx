"use client";

import { motion } from "framer-motion";
import { Cpu, ShieldCheck, MessageSquare, BadgeCheck } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/section";
import { fadeInUp, staggerChildren, viewportOnce } from "@/components/ui/motion";

const trustCards = [
  {
    icon: Cpu,
    title: "Professional Engineers",
    body: "Skilled technical specialists trained in systematic laptop diagnostics, hardware repairs, and component-level servicing.",
  },
  {
    icon: ShieldCheck,
    title: "Reliable Service Approach",
    body: "Thorough root-cause inspection and careful testing before every device is returned to you.",
  },
  {
    icon: MessageSquare,
    title: "Transparent Communication",
    body: "Clear explanations of the fault, repair options, and estimated costs before any work begins.",
  },
  {
    icon: BadgeCheck,
    title: "Affordable Solutions",
    body: "Practical, cost-conscious recommendations tailored to extend your laptop's performance and lifespan.",
  },
];

export function TrustIndicators() {
  return (
    <Section className="bg-bg-soft">
      {/* Subtle ambient light */}
      <div
        aria-hidden="true"
        className="absolute -top-24 right-0 w-[420px] h-[420px] rounded-full bg-pale-blue blur-3xl opacity-70 pointer-events-none"
      />

      <SectionHeader
        eyebrow="Built on Trust"
        title="Technology Deserves Expert Care."
        description="A2A Laptop Shopp focuses on reliable laptop servicing through technical knowledge, careful diagnosis, and transparent communication."
      />

      <motion.div
        variants={staggerChildren}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {trustCards.map((card) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.title}
              variants={fadeInUp}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.25 }}
              className="glass-card-tint rounded-[24px] p-7 flex flex-col h-full"
            >
              <div className="w-12 h-12 rounded-[16px] bg-navy-deep text-white flex items-center justify-center mb-5 shadow-soft">
                <Icon className="w-6 h-6" />
              </div>
              <h3 className="font-heading text-lg font-semibold text-navy-deep mb-2.5">
                {card.title}
              </h3>
              <p className="text-sm text-text-secondary leading-relaxed flex-1">
                {card.body}
              </p>
            </motion.div>
          );
        })}
      </motion.div>
    </Section>
  );
}
