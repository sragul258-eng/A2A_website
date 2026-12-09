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
    <Section className="bg-bg-soft py-14 md:py-16">
      {/* Subtle ambient light */}
      <div
        aria-hidden="true"
        className="absolute -top-24 right-0 w-[420px] h-[420px] rounded-full bg-pale-blue blur-3xl opacity-70 pointer-events-none"
      />

      <SectionHeader
        eyebrow="Built on Trust"
        title="Technology Deserves Expert Care."
        description="A2A Laptop Shopp focuses on reliable laptop servicing through technical knowledge, careful diagnosis, and transparent communication."
        className="mb-9 md:mb-10"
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
              whileHover={{ y: -4 }}
              transition={{ duration: 0.22 }}
              className="glass-card-tint rounded-[22px] p-6 flex flex-col h-full"
            >
              <div className="w-11 h-11 rounded-[14px] bg-navy-deep text-white flex items-center justify-center mb-4 shadow-soft">
                <Icon className="w-5 h-5" />
              </div>
              <h3 className="font-heading text-lg font-semibold text-navy-deep mb-2">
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
