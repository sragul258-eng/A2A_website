"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { fadeInUp, staggerChildren, viewportOnce } from "@/components/ui/motion";
import { Section, SectionHeader } from "@/components/ui/section";
import { SafeImage } from "@/components/ui/safe-image";
import { SITE_IMAGES } from "@/lib/images";
import { cn } from "@/lib/utils";

const services = [
  {
    id: "chip-level",
    title: "Chip-Level Service",
    tag: "Motherboard & Micro-Soldering",
    body: "Technical diagnosis and motherboard-level repair solutions performed by skilled engineers.",
    image: SITE_IMAGES.services.chipLevel,
    span: "lg:col-span-7",
  },
  {
    id: "hardware-upgrades",
    title: "Hardware Upgrades",
    tag: "RAM & NVMe SSD",
    body: "RAM, SSD, and compatible hardware upgrades to improve speed and extend laptop life.",
    image: SITE_IMAGES.services.hardwareUpgrades,
    span: "lg:col-span-5",
  },
  {
    id: "laptop-maintenance",
    title: "Laptop Maintenance",
    tag: "Thermal & Cooling Care",
    body: "Internal cleaning, cooling-system maintenance, and preventive care to keep your laptop running cool.",
    image: SITE_IMAGES.services.laptopMaintenance,
    span: "lg:col-span-5",
  },
  {
    id: "software-solutions",
    title: "Software Solutions",
    tag: "OS & Performance",
    body: "Operating system installation, troubleshooting, and software support for major platforms.",
    image: SITE_IMAGES.services.softwareSolutions,
    span: "lg:col-span-7",
  },
  {
    id: "screen-keyboard",
    title: "Screen and Keyboard Repair",
    tag: "Display & Input",
    body: "Solutions for damaged displays, keyboards, and related components with quality replacement parts.",
    image: SITE_IMAGES.services.screenKeyboard,
    span: "lg:col-span-6",
  },
  {
    id: "power-charging",
    title: "Power and Charging Issues",
    tag: "Battery & DC Circuits",
    body: "Diagnosis of charging problems and power-related faults, from ports to battery health.",
    image: SITE_IMAGES.services.powerCharging,
    span: "lg:col-span-6",
  },
];

export function Services() {
  return (
    <Section className="bg-white">
      <SectionHeader
        eyebrow="Complete Laptop Care"
        title="Complete Laptop Care. All in One Place."
        description="From chip-level diagnostics to performance upgrades, we provide practical technical solutions for every laptop need."
      />

      <motion.div
        variants={staggerChildren}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6"
      >
        {services.map((service) => (
          <motion.article
            key={service.id}
            variants={fadeInUp}
            className={cn(
              "group relative rounded-[26px] overflow-hidden min-h-[300px] sm:min-h-[330px] border border-border shadow-soft hover:shadow-navy transition-all duration-300",
              service.span
            )}
          >
            <Link
              href={`/services#${service.id}`}
              className="block relative w-full h-full min-h-[300px] sm:min-h-[330px]"
            >
              <SafeImage
                src={service.image.src}
                alt={service.image.alt}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 45vw"
                className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />

              {/* Rich Navy Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/95 via-navy-deep/65 to-navy-deep/20 transition-opacity duration-300" />

              {/* Top Tag Pill */}
              <div className="absolute top-5 left-5 right-5 flex items-center justify-between gap-2">
                <span className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-xs font-medium text-white">
                  {service.tag}
                </span>
                <span className="w-9 h-9 rounded-full bg-white/15 backdrop-blur-md border border-white/25 flex items-center justify-center text-white transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-blue-accent group-hover:border-blue-accent">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>

              {/* Bottom Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-7">
                <h3 className="text-xl sm:text-2xl font-heading font-bold text-white mb-2">
                  {service.title}
                </h3>
                <p className="text-sm sm:text-base text-slate-200 leading-relaxed line-clamp-2 max-w-xl">
                  {service.body}
                </p>
              </div>
            </Link>
          </motion.article>
        ))}
      </motion.div>
    </Section>
  );
}
