"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { fadeIn, slideInLeft } from "../ui/motion";
import { Section, SectionHeader } from "../ui/section";

const approachRows = [
  {
    title: "Professional Engineers",
    body:
      "Technical knowledge and a systematic approach to diagnosing laptop issues.",
  },
  {
    title: "Transparent Service",
    body:
      "Clear communication about the problem, recommended solution, and estimated cost.",
  },
  {
    title: "Affordable Solutions",
    body:
      "Practical service options with cost-conscious recommendations.",
  },
  {
    title: "Customer Communication",
    body:
      "Keeping you informed throughout the service process, every step of the way.",
  },
];

const staggerRows = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

export function WhyChooseUs() {
  return (
    <Section className="bg-bg-soft">
      <div className="grid lg:grid-cols-12 gap-12 items-center">
        {/* Image column — blends into content area */}
        <div className="lg:col-span-5 order-last lg:order-first">
          <motion.div
            variants={fadeIn}
            initial="hidden"
            animate="visible"
            className="relative h-[500px] rounded-2xl overflow-hidden shadow-xl border border-border"
          >
            <Image
              src="https://images.unsplash.com/photo-1555149133-09e916666ca8?q=80&w=1600&auto=format&fit=crop"
              alt="A2A Laptop Shopp workshop environment"
              fill
              sizes="(max-width: 1024px) 100vw, 600px"
              className="object-cover object-center transition-opacity duration-500 group-hover:opacity-95"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/40 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <h3 className="text-xl font-heading font-bold text-white">
                Built on technical expertise
              </h3>
            </div>
          </motion.div>
        </div>

        {/* Content column */}
        <div className="lg:col-span-7 space-y-6">
          <SectionHeader
            eyebrow="Our approach to service"
            title="Good Service Starts with the Right Approach."
            className="text-left"
          />

          <motion.div
            variants={staggerRows}
            initial="hidden"
            animate="visible"
            className="space-y-5"
          >
            {approachRows.map((row, i) => (
              <motion.div
                key={row.title}
                variants={slideInLeft}
                initial="hidden"
                animate="visible"
                transition={{ delay: i * 0.1 }}
                className="glass-soft rounded-xl p-6 border border-border flex gap-4"
              >
                <div className="w-10 h-10 rounded-lg bg-navy-deep flex items-center justify-center text-white shrink-0">
                  <span className="text-sm font-bold">{i + 1}</span>
                </div>
                <div>
                  <h4 className="font-heading font-semibold text-navy-deep">
                    {row.title}
                  </h4>
                  <p className="text-text-secondary text-sm leading-relaxed">
                    {row.body}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </Section>
  );
}
