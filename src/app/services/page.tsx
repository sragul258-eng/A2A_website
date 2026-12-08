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
  HelpCircle,
} from "lucide-react";
import { Navbar } from "@/components/navigation/navbar";
import { Footer } from "@/components/sections/footer";
import { Section, SectionHeader } from "@/components/ui/section";
import { SafeImage } from "@/components/ui/safe-image";
import { fadeInUp, staggerChildren, viewportOnce } from "@/components/ui/motion";
import { SITE_IMAGES } from "@/lib/images";

const serviceCatalogue = [
  {
    id: "chip-level",
    bookingKey: "chip-level",
    category: "Motherboard",
    icon: Cpu,
    title: "Chip-Level Service",
    description:
      "Motherboard diagnostics, short-circuit resolution, and precision micro-soldering.",
    image: SITE_IMAGES.services.chipLevel,
  },
  {
    id: "hardware-upgrades",
    bookingKey: "hardware-upgrades",
    category: "Performance",
    icon: HardDrive,
    title: "Hardware Upgrades",
    description:
      "Compatible RAM and NVMe SSD upgrades for faster boot times and multitasking.",
    image: SITE_IMAGES.services.hardwareUpgrades,
  },
  {
    id: "laptop-maintenance",
    bookingKey: "laptop-maintenance",
    category: "Thermal Care",
    icon: Fan,
    title: "Laptop Maintenance",
    description:
      "Internal dust cleaning, fan servicing, and thermal paste replacement.",
    image: SITE_IMAGES.services.laptopMaintenance,
  },
  {
    id: "software-solutions",
    bookingKey: "software-solutions",
    category: "OS & Drivers",
    icon: Terminal,
    title: "Software Solutions",
    description:
      "Clean OS installation, driver configuration, and system troubleshooting.",
    image: SITE_IMAGES.services.softwareSolutions,
  },
  {
    id: "screen-keyboard",
    bookingKey: "screen-keyboard",
    category: "Display & Input",
    icon: Monitor,
    title: "Screen and Keyboard Repair",
    description:
      "Display panel replacement, keyboard repairs, and hinge alignment.",
    image: SITE_IMAGES.services.screenKeyboard,
  },
  {
    id: "power-charging",
    bookingKey: "power-charging",
    category: "Power & Battery",
    icon: BatteryCharging,
    title: "Power and Charging Issues",
    description:
      "DC jack repair, battery health diagnostics, and charging circuit fixes.",
    image: SITE_IMAGES.services.powerCharging,
  },
];

const problemSelector = [
  {
    label: "My laptop is slow",
    service: "hardware-upgrades",
    hint: "RAM, SSD & OS optimization",
  },
  {
    label: "My laptop is overheating",
    service: "laptop-maintenance",
    hint: "Fan cleaning & thermal paste",
  },
  {
    label: "My laptop won't turn on",
    service: "chip-level",
    hint: "Power rail & motherboard check",
  },
  {
    label: "My laptop screen is damaged",
    service: "screen-keyboard",
    hint: "Display panel & hinge service",
  },
  {
    label: "I need a RAM or SSD upgrade",
    service: "hardware-upgrades",
    hint: "Compatible memory & storage",
  },
  {
    label: "I have another technical issue",
    service: "power-charging",
    hint: "Custom technical inspection",
  },
];

export default function ServicesPage() {
  return (
    <div className="flex flex-col flex-1">
      <Navbar />
      <main id="main-content" className="flex-1">
        {/* Compact Navy Header Banner */}
        <section className="relative bg-navy-deep pt-28 pb-12 sm:pt-32 sm:pb-14 overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(57,119,197,0.28),transparent_60%)] pointer-events-none"
          />
          <div className="section-inner relative z-10 text-center max-w-2xl mx-auto">
            <span className="eyebrow justify-center text-pale-blue mb-2.5">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-pale-blue" />
              Our Service Catalogue
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-[2.5rem] font-heading font-bold text-white leading-[1.15] mb-3">
              Complete Laptop Care. All in One Place.
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed mx-auto">
              From chip-level diagnostics to performance upgrades, we provide
              practical technical solutions for every laptop need.
            </p>
          </div>
        </section>

        {/* Strict 3x2 Desktop Service Grid */}
        <Section className="bg-bg-soft py-12 md:py-14">
          <motion.div
            variants={staggerChildren}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="grid grid-cols-1 md:grid-cols-2 min-[1200px]:grid-cols-3 gap-6"
          >
            {serviceCatalogue.map((svc) => {
              const Icon = svc.icon;
              return (
                <motion.article
                  key={svc.id}
                  id={svc.id}
                  variants={fadeInUp}
                  className="scroll-mt-24 h-full"
                >
                  <Link
                    href={`/book?service=${encodeURIComponent(svc.bookingKey)}`}
                    className="group flex flex-col h-full rounded-[22px] overflow-hidden bg-white/[0.82] backdrop-blur-[16px] border border-[#DBE6F5]/90 shadow-[0_8px_28px_-10px_rgba(8,26,53,0.1)] hover:border-blue-accent/45 hover:shadow-[0_14px_34px_-10px_rgba(57,119,197,0.24)] transition-all duration-300"
                  >
                    {/* Compact Top Image Container (140-150px) */}
                    <div className="relative w-full h-[140px] sm:h-[150px] shrink-0 overflow-hidden border-b border-[#DBE6F5]/80 bg-pale-blue/40">
                      <SafeImage
                        src={svc.image.src}
                        alt={svc.image.alt}
                        fill
                        sizes="(max-width: 767px) 100vw, (max-width: 1199px) 50vw, 33vw"
                        className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
                        loading="lazy"
                      />
                    </div>

                    {/* Consistent Content Area (~150-165px) */}
                    <div className="p-5 flex flex-col flex-1 justify-between gap-3">
                      <div className="space-y-1.5">
                        <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-blue-accent">
                          <Icon className="w-3.5 h-3.5" />
                          <span>{svc.category}</span>
                        </div>

                        <h2 className="font-heading font-semibold text-navy-deep text-[1.05rem] sm:text-lg leading-snug">
                          {svc.title}
                        </h2>

                        <p className="text-text-secondary text-sm leading-relaxed line-clamp-2">
                          {svc.description}
                        </p>
                      </div>

                      <div className="pt-2 border-t border-border/60 flex items-center justify-between text-xs font-semibold text-navy-primary group-hover:text-blue-accent transition-colors">
                        <span>Book or Enquire</span>
                        <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                      </div>
                    </div>
                  </Link>
                </motion.article>
              );
            })}
          </motion.div>
        </Section>

        {/* Compact Problem Selector */}
        <Section className="bg-white py-12 md:py-14">
          <SectionHeader
            eyebrow="Quick Diagnosis"
            title="Not Sure Which Service You Need?"
            description="Select the symptom that best matches your laptop issue to start a pre-filled service enquiry."
            className="mb-8 md:mb-10"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
            {problemSelector.map((item) => (
              <Link
                key={item.label}
                href={`/book?service=${encodeURIComponent(item.service)}&issue=${encodeURIComponent(item.label)}`}
                className="group glass-card-tint rounded-[20px] p-4 sm:p-5 flex items-center justify-between gap-4 hover:border-blue-accent/50 transition-all"
              >
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-[12px] bg-navy-deep text-white flex items-center justify-center shrink-0 group-hover:bg-blue-accent transition-colors">
                    <HelpCircle className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-heading font-semibold text-navy-deep text-sm">
                      {item.label}
                    </p>
                    <p className="text-xs text-text-secondary mt-0.5">
                      {item.hint}
                    </p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-blue-accent shrink-0 group-hover:translate-x-1 transition-transform" />
              </Link>
            ))}
          </div>
        </Section>
      </main>
      <Footer />
    </div>
  );
}
