"use client";

import { motion } from "framer-motion";
import {
  fadeIn,
  slideInLeft,
  staggerChildren,
  viewportOnce,
} from "@/components/ui/motion";
import { Section, SectionHeader } from "@/components/ui/section";
import { SafeImage } from "@/components/ui/safe-image";
import { SITE_IMAGES } from "@/lib/images";

const approachRows = [
  {
    number: "01",
    title: "Professional Engineers",
    body: "Technical knowledge and a systematic approach to diagnosing laptop issues accurately.",
  },
  {
    number: "02",
    title: "Transparent Service",
    body: "Clear communication about the problem, recommended solution, and estimated cost upfront.",
  },
  {
    number: "03",
    title: "Affordable Solutions",
    body: "Practical service options with cost-conscious recommendations and no unnecessary upsells.",
  },
  {
    number: "04",
    title: "Customer Communication",
    body: "Keeping you informed throughout the service process, every step of the way.",
  },
];

export function WhyChooseUs() {
  return (
    <Section className="bg-bg-soft">
      <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left: Servicing Image with smooth gradient blend */}
        <motion.div
          variants={fadeIn}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="lg:col-span-5"
        >
          <div className="relative h-[420px] sm:h-[500px] lg:h-[560px] rounded-[28px] overflow-hidden border border-white/80 shadow-glass">
            <SafeImage
              src={SITE_IMAGES.workshop.whyChooseUs.src}
              alt={SITE_IMAGES.workshop.whyChooseUs.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 520px"
              className="object-cover object-center"
              loading="lazy"
            />
            {/* Smooth gradient blend */}
            <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/90 via-navy-deep/25 to-transparent" />
            <div className="hidden lg:block absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-bg-soft/70 to-transparent" />

            <div className="absolute bottom-6 left-6 right-6 glass-navy rounded-[20px] p-5">
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-pale-blue/80 block mb-1">
                Illustrative Workshop View
              </span>
              <h3 className="text-lg font-heading font-bold text-white">
                Built on Technical Expertise
              </h3>
            </div>
          </div>
        </motion.div>

        {/* Right: Four aligned content blocks */}
        <div className="lg:col-span-7">
          <SectionHeader
            eyebrow="Our Approach to Service"
            title="Good Service Starts with the Right Approach."
            align="left"
            className="mb-8"
          />

          <motion.div
            variants={staggerChildren}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="space-y-4"
          >
            {approachRows.map((row) => (
              <motion.div
                key={row.number}
                variants={slideInLeft}
                className="glass rounded-[22px] p-5 sm:p-6 flex items-start gap-4 sm:gap-5 hover:border-blue-accent/35 transition-colors"
              >
                <div className="w-11 h-11 rounded-[14px] bg-navy-deep text-white flex items-center justify-center shrink-0 font-heading text-sm font-bold shadow-soft">
                  {row.number}
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-navy-deep text-base sm:text-lg mb-1">
                    {row.title}
                  </h3>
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
