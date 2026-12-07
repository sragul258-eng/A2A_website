"use client";

import { motion } from "framer-motion";
import {
  CalendarCheck,
  SearchCheck,
  FileSpreadsheet,
  Wrench,
  PackageCheck,
} from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/section";
import { fadeInUp, staggerChildren, viewportOnce } from "@/components/ui/motion";

const steps = [
  {
    step: "01",
    icon: CalendarCheck,
    title: "Book Your Service",
    description:
      "Submit your laptop details and issue online or connect via WhatsApp.",
  },
  {
    step: "02",
    icon: SearchCheck,
    title: "Device Inspection",
    description:
      "Our engineers carefully inspect your laptop to identify the root cause.",
  },
  {
    step: "03",
    icon: FileSpreadsheet,
    title: "Diagnosis & Estimate",
    description:
      "Receive a clear technical explanation and transparent cost estimate first.",
  },
  {
    step: "04",
    icon: Wrench,
    title: "Repair & Testing",
    description:
      "Precision servicing followed by multi-point stability and thermal checks.",
  },
  {
    step: "05",
    icon: PackageCheck,
    title: "Ready for Collection",
    description:
      "Pick up your tested, reliable laptop with clear guidance on care.",
  },
];

export function ServiceTimeline() {
  return (
    <Section className="bg-white">
      <SectionHeader
        eyebrow="Service Process"
        title="Simple. Transparent. Professional."
        description="A structured five-step workflow so you always know what is happening with your laptop."
      />

      <div className="relative">
        {/* Desktop horizontal connecting line */}
        <div
          aria-hidden="true"
          className="hidden lg:block absolute top-11 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-pale-blue via-blue-accent/40 to-pale-blue z-0"
        />

        <motion.div
          variants={staggerChildren}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 relative z-10"
        >
          {steps.map((item) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.step}
                variants={fadeInUp}
                className="glass-card-tint rounded-[24px] p-6 flex flex-col items-start lg:items-center lg:text-center h-full"
              >
                <div className="flex items-center gap-3 lg:flex-col lg:gap-2 mb-4">
                  <div className="relative w-14 h-14 rounded-[18px] bg-navy-deep text-white flex items-center justify-center shadow-soft">
                    <Icon className="w-6 h-6" />
                    <span className="absolute -top-2 -right-2 px-2 py-0.5 rounded-full bg-blue-accent text-white text-[10px] font-bold">
                      {item.step}
                    </span>
                  </div>
                </div>
                <h3 className="font-heading font-semibold text-navy-deep text-base sm:text-lg mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </Section>
  );
}
