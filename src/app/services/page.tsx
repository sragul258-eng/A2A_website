"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, HelpCircle } from "lucide-react";
import { Navbar } from "@/components/navigation/navbar";
import { Footer } from "@/components/sections/footer";
import { Section, SectionHeader } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { SafeImage } from "@/components/ui/safe-image";
import { fadeInUp, staggerChildren, viewportOnce } from "@/components/ui/motion";
import { SITE_IMAGES } from "@/lib/images";

const serviceDetails = [
  {
    id: "hardware-repair",
    bookingKey: "chip-level",
    title: "Hardware Repair",
    tag: "Components & Ports",
    body: "Component-level repairs for damaged laptop hardware, including motherboards, ports, connectors, and internal circuitry.",
    image: SITE_IMAGES.services.hardwareRepair,
    issues: [
      "Laptop won't power on",
      "Broken DC power jack",
      "Damaged USB or HDMI ports",
      "Motherboard failure",
      "Overheating and thermal shutdown",
    ],
  },
  {
    id: "chip-level",
    bookingKey: "chip-level",
    title: "Chip-Level Service",
    tag: "Micro-Soldering",
    body: "Motherboard-level diagnosis and repair using professional diagnostic tools and precision micro-soldering techniques.",
    image: SITE_IMAGES.services.chipLevel,
    issues: [
      "No display output",
      "Short circuits on motherboard",
      "Failed power circuits",
      "Corrosion or liquid damage",
      "Chip-level component replacement",
    ],
  },
  {
    id: "hardware-upgrades",
    bookingKey: "hardware-upgrades",
    title: "RAM and SSD Upgrades",
    tag: "Speed & Storage",
    body: "Memory and NVMe/SATA storage upgrades to improve responsiveness, multitasking, and boot times on compatible laptops.",
    image: SITE_IMAGES.services.hardwareUpgrades,
    issues: [
      "Slow overall performance",
      "Low storage space",
      "Long startup and boot times",
      "Multitasking lag",
      "Outdated hard drive technology",
    ],
  },
  {
    id: "laptop-maintenance",
    bookingKey: "laptop-maintenance",
    title: "Laptop Cleaning and Maintenance",
    tag: "Thermal Care",
    body: "Internal dust removal, fan and heatsink servicing, thermal paste replacement, and preventive hardware care.",
    image: SITE_IMAGES.services.laptopMaintenance,
    issues: [
      "Loud or grinding fan noise",
      "Frequent overheating",
      "Dust buildup inside vents",
      "Thermal throttling under load",
      "Reduced battery efficiency",
    ],
  },
  {
    id: "screen-keyboard",
    bookingKey: "screen-keyboard",
    title: "Display and Keyboard Repair",
    tag: "Screen & Input",
    body: "Screen replacement, keyboard repair, and hinge servicing for damaged displays and unresponsive input devices.",
    image: SITE_IMAGES.services.screenKeyboard,
    issues: [
      "Cracked or broken screen",
      "Flickering or dim display",
      "Unresponsive keyboard keys",
      "Liquid spill on keyboard",
      "Backlight or hinge issues",
    ],
  },
  {
    id: "software-solutions",
    bookingKey: "software-solutions",
    title: "Software Installation & Troubleshooting",
    tag: "OS & Drivers",
    body: "Operating system installation, driver configuration, malware removal, and software support for major platforms.",
    image: SITE_IMAGES.services.softwareSolutions,
    issues: [
      "Operating system boot errors",
      "Virus and malware removal",
      "Driver conflicts & updates",
      "Clean OS installation",
      "System sluggishness",
    ],
  },
  {
    id: "power-charging",
    bookingKey: "power-charging",
    title: "Power and Charging Issues",
    tag: "Battery & Power",
    body: "Diagnosis and repair of charging problems, battery health checks, adapter testing, and power-related faults.",
    image: SITE_IMAGES.services.powerCharging,
    issues: [
      "Laptop not charging",
      "Battery drains rapidly",
      "Loose charging port",
      "Power adapter faults",
      "Sudden unexpected shutdowns",
    ],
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
        {/* Hero */}
        <section className="relative bg-navy-deep pt-32 pb-16 sm:pt-36 sm:pb-20 overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(57,119,197,0.3),transparent_60%)] pointer-events-none"
          />
          <div className="section-inner relative z-10">
            <SectionHeader
              eyebrow="Our Service Offering"
              title="Solutions for Every Laptop Need."
              description="Systematic diagnostics, transparent estimates, and careful servicing across hardware, chip-level, and software needs."
              theme="dark"
              className="mb-0"
            />
          </div>
        </section>

        {/* Services Grid */}
        <Section className="bg-bg-soft">
          <motion.div
            variants={staggerChildren}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
          >
            {serviceDetails.map((svc) => (
              <motion.article
                key={svc.id}
                id={svc.id}
                variants={fadeInUp}
                className="glass rounded-[26px] overflow-hidden flex flex-col h-full scroll-mt-28 hover:shadow-navy transition-shadow duration-300"
              >
                <div className="relative h-52 w-full overflow-hidden">
                  <SafeImage
                    src={svc.image.src}
                    alt={svc.image.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover object-center"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/80 via-navy-deep/20 to-transparent" />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-xs font-medium text-white">
                    {svc.tag}
                  </span>
                </div>

                <div className="p-6 sm:p-7 flex flex-col flex-1">
                  <h2 className="font-heading font-bold text-navy-deep text-xl mb-2.5">
                    {svc.title}
                  </h2>
                  <p className="text-text-secondary text-sm leading-relaxed mb-5">
                    {svc.body}
                  </p>

                  <div className="mb-6 flex-1">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-blue-accent mb-3">
                      Common Issues Addressed
                    </h3>
                    <ul className="space-y-2 text-sm text-text-primary">
                      {svc.issues.map((issue) => (
                        <li key={issue} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-blue-accent shrink-0 mt-0.5" />
                          <span>{issue}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Button variant="solid" size="md" asChild className="w-full">
                    <Link
                      href={`/book?service=${encodeURIComponent(svc.bookingKey)}`}
                    >
                      Enquire About This Service
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </Button>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </Section>

        {/* Interactive Problem Selector */}
        <Section className="bg-white">
          <SectionHeader
            eyebrow="Quick Diagnosis"
            title="Not Sure Which Service You Need?"
            description="Select the symptom that best matches your laptop issue to start a pre-filled service enquiry."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
            {problemSelector.map((item) => (
              <Link
                key={item.label}
                href={`/book?service=${encodeURIComponent(item.service)}&issue=${encodeURIComponent(item.label)}`}
                className="group glass-card-tint rounded-[22px] p-5 flex items-center justify-between gap-4 hover:border-blue-accent/50 transition-all"
              >
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-[14px] bg-navy-deep text-white flex items-center justify-center shrink-0 group-hover:bg-blue-accent transition-colors">
                    <HelpCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-heading font-semibold text-navy-deep text-sm sm:text-base">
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
