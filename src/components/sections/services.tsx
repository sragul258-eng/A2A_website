"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { fadeInUp, scaleIn } from "../ui/motion";
import { Section, SectionHeader } from "../ui/section";
import { Button } from "../ui/button";

const services = [
  {
    id: "chip-level",
    title: "Chip-Level Service",
    body:
      "Technical diagnosis and motherboard-level repair solutions performed by skilled engineers.",
    image:
      "https://images.unsplash.com/photo-1581092921464-ea7be707a540?q=80&w=1200&auto=format&fit=crop",
    featured: true,
  },
  {
    id: "hardware-upgrades",
    title: "Hardware Upgrades",
    body:
      "RAM, SSD, and compatible hardware upgrades to improve performance and extend laptop life.",
    image:
      "https://images.unsplash.com/photo-1591445377439-c5803ac59f65?q=80&w=1200&auto=format&fit=crop",
    featured: false,
  },
  {
    id: "laptop-maintenance",
    title: "Laptop Maintenance",
    body:
      "Internal cleaning, cooling-system maintenance, and preventive care to keep your laptop running cool.",
    image:
      "https://images.unsplash.com/photo-1555149133-09e916666ca8?q=80&w=1200&auto=format&fit=crop",
    featured: false,
  },
  {
    id: "software-solutions",
    title: "Software Solutions",
    body:
      "Operating system installation, troubleshooting, and software support for all major platforms.",
    image:
      "https://images.unsplash.com/photo-1531296476807-07e278058f82?q=80&w=1200&auto=format&fit=crop",
    featured: false,
  },
  {
    id: "screen-keyboard",
    title: "Screen and Keyboard Repair",
    body:
      "Solutions for damaged displays, keyboards, and related components with quality replacement parts.",
    image:
      "https://images.unsplash.com/photo-1603424088867-09b3b2b9bf90?q=80&w=1200&auto=format&fit=crop",
    featured: false,
  },
  {
    id: "power-charging",
    title: "Power and Charging Issues",
    body:
      "Diagnosis of charging problems and power-related faults, from ports to battery health.",
    image:
      "https://images.unsplash.com/photo-1550745167-9bc3d3986831?q=80&w=1200&auto=format&fit=crop",
    featured: false,
  },
];

export function Services() {
  return (
    <Section>
      <SectionHeader
        eyebrow="Complete laptop care"
        title="Complete Laptop Care. All in One Place."
        description="From hardware repairs to performance upgrades, we provide practical technical solutions for your laptop needs."
      />

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {services.map((service) => {
          const isFeatured = service.featured;
          return (
            <motion.div
              key={service.id}
              variants={scaleIn}
              initial="hidden"
              animate="visible"
              className={`
                relative group rounded-xl overflow-hidden cursor-pointer aspect-video
                ${isFeatured ? "md:col-span-7 lg:col-span-8" : "md:col-span-5 lg:col-span-4"}
              `}
              whileHover={{ scale: isFeatured ? 1 : 1.01 }}
            >
              <Image
                src={service.image}
                alt={service.title}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/90 via-navy-deep/40 to-transparent p-6 flex flex-col justify-end">
                <span className="text-xs font-semibold tracking-wider text-blue-accent/90 mb-2">
                  View details
                </span>
                <h3 className="text-xl md:text-2xl font-heading font-bold text-white mb-2">
                  {service.title}
                </h3>
                <p className="text-slate-200 text-sm md:text-base leading-relaxed line-clamp-3 opacity-90">
                  {service.body}
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  asChild
                  className="mt-4 border-white/30 text-white hover:bg-white/20 w-fit"
                >
                  <Link href={`/services#${service.id}`}>Learn more</Link>
                </Button>
              </div>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}
