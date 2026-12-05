"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerChildren } from "../ui/motion";
import { Section, SectionHeader } from "../ui/section";

const commitments = [
  {
    title: "Professional Engineers",
    body:
      "Technical knowledge and a systematic approach to diagnosing and repairing laptop issues.",
  },
  {
    title: "Reliable Service Approach",
    body:
      "Every repair follows a clear process, from diagnosis to testing, so you know what to expect.",
  },
  {
    title: "Transparent Communication",
    body:
      "Clear explanations of the problem, recommended solution, and cost before any work begins.",
  },
  {
    title: "Affordable Solutions",
    body:
      "Practical repair and upgrade options with cost-conscious recommendations, never unnecessary upsells.",
  },
];

export function TrustIndicators() {
  return (
    <Section className="bg-bg-soft">
      <SectionHeader
        eyebrow="Our commitments to you"
        title="Technology Deserves Expert Care."
        description="At A2A Laptop Shopp, we believe reliable laptop service begins with the right diagnosis, professional technical knowledge, and honest customer communication."
      />

      <motion.div
        variants={staggerChildren}
        initial="hidden"
        animate="visible"
        className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {commitments.map((item) => (
          <motion.div
            key={item.title}
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            className="glass-soft rounded-xl p-8 border border-border"
          >
            <h3 className="text-lg font-heading font-semibold text-navy-deep mb-3">
              {item.title}
            </h3>
            <p className="text-text-secondary leading-relaxed">{item.body}</p>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}
