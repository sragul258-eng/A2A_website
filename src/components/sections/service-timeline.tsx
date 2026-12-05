"use client";

import { motion } from "framer-motion";
import { fadeInUp, scaleIn } from "../ui/motion";
import { Section, SectionHeader } from "../ui/section";

const steps = [
  {
    step: 1,
    title: "Book Your Service",
    body:
      "Tell us about your laptop and the issue you're facing. We'll schedule a convenient time for inspection.",
  },
  {
    step: 2,
    title: "Device Inspection",
    body:
      "Our engineers examine your laptop thoroughly to identify the root cause of the problem.",
  },
  {
    step: 3,
    title: "Diagnosis and Estimate",
    body:
      "We explain the problem, recommend a solution, and provide a clear cost estimate for your approval.",
  },
  {
    step: 4,
    title: "Repair and Testing",
    body:
      "Repair work proceeds only after you approve the proposed solution. Every repair is tested before completion.",
  },
  {
    step: 5,
    title: "Ready for Collection",
    body:
      "Your laptop is ready for collection, cleaned, tested, and performing at its best.",
  },
];

export function ServiceTimeline() {
  return (
    <Section>
      <SectionHeader
        eyebrow="Our service process"
        title="Simple. Transparent. Professional."
        description="Repair work proceeds only after you approve the proposed solution. No surprises, no hidden costs."
      />

      <div className="relative max-w-4xl mx-auto">
        {/* Timeline connector line */}
        <div className="absolute left-10 top-0 bottom-0 w-0.5 bg-border" />

        {steps.map((step, i) => (
          <motion.div
            key={step.step}
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: i * 0.15 }}
            className="relative mb-16 pl-14"
          >
            {/* Step marker */}
            <div className="absolute left-0 top-4 w-8 h-8 rounded-full bg-navy-deep flex items-center justify-center text-white font-heading font-bold shadow-lg z-10">
              {step.step}
            </div>

            <div className="glass-soft rounded-2xl p-8 border border-border relative">
              <div className="flex items-start gap-4">
                <div className="text-xs font-semibold tracking-wider text-blue-accent mb-1">
                  Step {step.step}
                </div>
                <h4 className="font-heading font-semibold text-navy-deep text-lg mb-2">
                  {step.title}
                </h4>
                <p className="text-text-secondary leading-relaxed">
                  {step.body}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
