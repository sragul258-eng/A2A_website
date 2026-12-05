"use client";

import { Navbar } from "@/components/navigation/navbar";
import { Footer } from "@/components/sections/footer";
import { Section, SectionHeader } from "@/components/ui/section";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { motion } from "framer-motion";
import { fadeInUp } from "@/components/ui/motion";

const serviceDetails = [
  {
    id: "hardware-repair",
    title: "Hardware Repair",
    body:
      "Component-level repairs for damaged laptop hardware, including motherboards, ports, connectors, and internal circuitry.",
    image:
      "https://images.unsplash.com/photo-1581092921464-ea7be707a540?q=80&w=1200&auto=format&fit=crop",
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
    title: "Chip-Level Service",
    body:
      "Motherboard-level diagnosis and repair using professional tools and microsoldering techniques.",
    image:
      "https://images.unsplash.com/photo-1588812622013-02d5ebf5a84a?q=80&w=1200&auto=format&fit=crop",
    issues: [
      "No display output",
      "Short circuits on motherboard",
      "Failed power circuits",
      "Corrosion or liquid damage",
      "Chip-level component replacement",
    ],
  },
  {
    id: "ram-ssd",
    title: "RAM and SSD Upgrades",
    body:
      "Memory and storage upgrades to improve speed, multitasking, and boot times on compatible laptops.",
    image:
      "https://images.unsplash.com/photo-1591445377439-c5803ac59f65?q=80&w=1200&auto=format&fit=crop",
    issues: [
      "Slow performance",
      "Low storage space",
      "Long boot times",
      "Multitasking lag",
      "Outdated storage technology",
    ],
  },
  {
    id: "cleaning-maintenance",
    title: "Laptop Cleaning and Maintenance",
    body:
      "Internal cleaning, fan and heatsink servicing, thermal paste replacement, and preventive care.",
    image:
      "https://images.unsplash.com/photo-1555149133-09e916666ca8?q=80&w=1200&auto=format&fit=crop",
    issues: [
      "Loud fan noise",
      "Overheating",
      "Dust buildup inside",
      "Thermal throttling",
      "Reduced battery life",
    ],
  },
  {
    id: "display-keyboard",
    title: "Display and Keyboard Repair",
    body:
      "Screen replacement, keyboard repair, and related component servicing for damaged displays and input devices.",
    image:
      "https://images.unsplash.com/photo-1603424088867-09b3b2b9bf90?q=80&w=1200&auto=format&fit=crop",
    issues: [
      "Cracked or broken screen",
      "Flickering display",
      "Unresponsive keyboard keys",
      "Liquid spill on keyboard",
      "Backlight issues",
    ],
  },
  {
    id: "software",
    title: "Software Installation and Troubleshooting",
    body:
      "Operating system installation, driver setup, virus removal, and software support for all major platforms.",
    image:
      "https://images.unsplash.com/photo-1531296476807-07e278058f82?q=80&w=1200&auto=format&fit=crop",
    issues: [
      "Operating system errors",
      "Virus and malware removal",
      "Driver conflicts",
      "Software installation",
      "System performance issues",
    ],
  },
  {
    id: "power-charging",
    title: "Power and Charging Issues",
    body:
      "Diagnosis and repair of charging problems, battery health checks, and power-related faults.",
    image:
      "https://images.unsplash.com/photo-1550745167-9bc3d3986831?q=80&w=1200&auto=format&fit=crop",
    issues: [
      "Laptop not charging",
      "Battery drains quickly",
      "Loose charging port",
      "Adapter issues",
      "Sudden power loss",
    ],
  },
];

const problemSelector = [
  "My laptop is slow",
  "My laptop is overheating",
  "My laptop won't turn on",
  "My laptop screen is damaged",
  "I need a RAM or SSD upgrade",
  "I have another technical issue",
];

export default function ServicesPage() {
  return (
    <div className="flex flex-col flex-1">
      <Navbar />
      <main className="flex-1">
        {/* Page hero */}
        <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden bg-navy-deep">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,#183B67/40,transparent)]" />
          <div className="relative z-10 section-inner px-6 text-center">
            <SectionHeader
              eyebrow="Our service offering"
              title="Solutions for Every Laptop Need."
              className="text-center mx-auto"
            />
          </div>
        </section>

        {/* Service grid */}
        <Section>
          <div className="grid md:grid-cols-3 gap-6">
            {serviceDetails.map((svc) => (
              <motion.div
                key={svc.id}
                variants={fadeInUp}
                initial="hidden"
                animate="visible"
                transition={{ delay: serviceDetails.indexOf(svc) * 0.08 }}
                className="glass-soft rounded-2xl p-8 border border-border hover:shadow-lg transition-shadow"
              >
                <div className="relative h-48 rounded-xl overflow-hidden mb-6">
                  <Image
                    src={svc.image}
                    alt={svc.title}
                    fill
                    className="object-cover object-center"
                    sizes="(max-width: 768px) 100vw, 400px"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/80 to-transparent" />
                </div>
                <h3 className="font-heading font-semibold text-navy-deep text-xl mb-3">
                  {svc.title}
                </h3>
                <p className="text-text-secondary text-sm leading-relaxed mb-6">
                  {svc.body}
                </p>
                <h4 className="text-xs font-semibold tracking-wider text-blue-accent mb-2">
                  Common issues addressed
                </h4>
                <ul className="space-y-1 mb-6 text-sm text-text-secondary">
                  {svc.issues.map((issue) => (
                    <li key={issue} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-accent" />
                      {issue}
                    </li>
                  ))}
                </ul>
                <Button variant="outline" size="sm" asChild>
                  <Link href={`/book?service=${svc.id}`}>
                    Enquire about {svc.title}
                  </Link>
                </Button>
              </motion.div>
            ))}
          </div>
        </Section>

        {/* Problem selector */}
        <Section className="bg-bg-soft">
          <SectionHeader
            eyebrow="Not sure what's wrong?"
            title="Tell us the issue, we'll help you find the right service."
            description="Select the problem that matches your situation."
          />
          <div className="max-w-3xl mx-auto grid md:grid-cols-2 gap-3">
            {problemSelector.map((p) => (
              <button
                key={p}
                className="glass-soft rounded-xl p-4 border border-border text-left text-sm font-medium text-navy-deep hover:bg-white hover:shadow-sm transition-all"
                onClick={() => {
                  const url = new URL("/book", window.location.origin);
                  url.searchParams.set("issue", p);
                  window.location.href = url.toString();
                }}
              >
                {p}
              </button>
            ))}
          </div>
        </Section>
      </main>
      <Footer />
    </div>
  );
}
