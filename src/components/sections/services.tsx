"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Cpu,
  HardDrive,
  Fan,
  Terminal,
  Monitor,
  BatteryCharging,
} from "lucide-react";
import { fadeInUp, staggerChildren, viewportOnce } from "@/components/ui/motion";
import { Section, SectionHeader } from "@/components/ui/section";
import { SafeImage } from "@/components/ui/safe-image";
import { SITE_IMAGES } from "@/lib/images";

const services = [
  {
    id: "chip-level",
    title: "Chip-Level Service",
    tag: "Motherboard",
    icon: Cpu,
    body: "Technical diagnosis and motherboard-level repair solutions performed by skilled engineers.",
    image: SITE_IMAGES.services.chipLevel,
  },
  {
    id: "hardware-upgrades",
    title: "Hardware Upgrades",
    tag: "RAM & NVMe SSD",
    icon: HardDrive,
    body: "RAM, SSD, and compatible hardware upgrades to improve speed and extend laptop life.",
    image: SITE_IMAGES.services.hardwareUpgrades,
  },
  {
    id: "laptop-maintenance",
    title: "Laptop Maintenance",
    tag: "Thermal Care",
    icon: Fan,
    body: "Internal cleaning, cooling-system maintenance, and preventive care to keep your laptop running cool.",
    image: SITE_IMAGES.services.laptopMaintenance,
  },
  {
    id: "software-solutions",
    title: "Software Solutions",
    tag: "OS & Drivers",
    icon: Terminal,
    body: "Operating system installation, troubleshooting, and software support for major platforms.",
    image: SITE_IMAGES.services.softwareSolutions,
  },
  {
    id: "screen-keyboard",
    title: "Screen and Keyboard Repair",
    tag: "Display & Input",
    icon: Monitor,
    body: "Solutions for damaged displays, keyboards, and related components with quality replacement parts.",
    image: SITE_IMAGES.services.screenKeyboard,
  },
  {
    id: "power-charging",
    title: "Power and Charging Issues",
    tag: "Power & Battery",
    icon: BatteryCharging,
    body: "Diagnosis of charging problems and power-related faults, from ports to battery health.",
    image: SITE_IMAGES.services.powerCharging,
  },
];

export function Services() {
  return (
    <Section className="bg-white py-14 md:py-16">
      <SectionHeader
        eyebrow="Complete Laptop Care"
        title="Complete Laptop Care. All in One Place."
        description="From chip-level diagnostics to performance upgrades, we provide practical technical solutions for every laptop need."
        className="mb-9 md:mb-10"
      />

      <motion.div
        variants={staggerChildren}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {services.map((service) => {
          const Icon = service.icon;
          return (
            <motion.article
              key={service.id}
              variants={fadeInUp}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.22 }}
              className="h-full"
            >
              <Link
                href={`/services#${service.id}`}
                className="group flex flex-col h-full rounded-[22px] overflow-hidden bg-white/[0.84] backdrop-blur-[16px] border border-[#DBE6F5]/90 shadow-[0_8px_28px_-10px_rgba(8,26,53,0.09)] hover:border-blue-accent/45 hover:shadow-[0_14px_34px_-10px_rgba(57,119,197,0.22)] transition-all duration-300"
              >
                {/* Compact Top Image (140px) */}
                <div className="relative w-full h-[140px] shrink-0 overflow-hidden border-b border-[#DBE6F5]/80 bg-pale-blue/40">
                  <SafeImage
                    src={service.image.src}
                    alt={service.image.alt}
                    fill
                    sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
                    className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
                    loading="lazy"
                  />
                </div>

                {/* Equal-Height Content Body */}
                <div className="p-5 flex flex-col flex-1 justify-between gap-3">
                  <div className="space-y-1.5">
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-blue-accent">
                      <Icon className="w-3.5 h-3.5" />
                      <span>{service.tag}</span>
                    </div>

                    <h3 className="text-[1.05rem] sm:text-lg font-heading font-semibold text-navy-deep leading-snug">
                      {service.title}
                    </h3>

                    <p className="text-sm text-text-secondary leading-relaxed line-clamp-2">
                      {service.body}
                    </p>
                  </div>

                  <div className="pt-2.5 border-t border-border/60 flex items-center justify-between text-xs font-semibold text-navy-primary group-hover:text-blue-accent transition-colors">
                    <span>Learn More</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            </motion.article>
          );
        })}
      </motion.div>
    </Section>
  );
}
