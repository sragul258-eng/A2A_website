"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, ShieldCheck, Wrench } from "lucide-react";
import { fadeInUp, staggerChildren } from "@/components/ui/motion";
import { Button } from "@/components/ui/button";
import { SafeImage } from "@/components/ui/safe-image";
import { SITE_IMAGES } from "@/lib/images";

const highlights = [
  {
    icon: Wrench,
    title: "Professional Technical Support",
    detail: "Systematic hardware & chip-level diagnostics",
  },
  {
    icon: ShieldCheck,
    title: "Transparent Service Process",
    detail: "Clear estimates before any repair begins",
  },
  {
    icon: CheckCircle2,
    title: "Customer-Focused Care",
    detail: "Data-respectful handling & regular updates",
  },
];

export function Hero() {
  return (
    <section className="relative min-h-[680px] lg:min-h-[780px] flex items-center overflow-hidden bg-navy-deep pt-28 pb-16 md:pt-32 md:pb-24">
      {/* Background Hardware Image */}
      <div className="absolute inset-0 z-0">
        <SafeImage
          src={SITE_IMAGES.hero.main.src}
          alt={SITE_IMAGES.hero.main.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-50"
        />
      </div>

      {/* Deep Navy Gradient Overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] bg-gradient-to-r from-navy-deep/95 via-navy-deep/85 to-navy-primary/70"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] bg-[radial-gradient(circle_at_25%_25%,rgba(57,119,197,0.28),transparent_55%)] pointer-events-none"
      />

      <div className="section-inner relative z-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Content Column */}
          <motion.div
            variants={staggerChildren}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 space-y-6"
          >
            <motion.div variants={fadeInUp}>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-md text-xs font-semibold uppercase tracking-[0.14em] text-pale-blue">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-accent" />
                A2A Laptop Shopp — Built on Trust
              </span>
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold leading-[1.08] tracking-tight text-white"
            >
              Your Laptop.{" "}
              <span className="text-pale-blue">Our Expertise.</span>
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="text-xl sm:text-2xl font-heading font-medium text-pale-blue/90 leading-snug max-w-xl"
            >
              Performance Starts with the Right Care.
            </motion.p>

            <motion.p
              variants={fadeInUp}
              className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl"
            >
              Professional laptop servicing, expert technical solutions, and
              customer-focused support — all under one roof.
            </motion.p>

            <motion.div
              variants={fadeInUp}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <Button
                variant="glass"
                size="lg"
                asChild
                className="font-semibold shadow-navy"
              >
                <Link href="/book">
                  Book a Service
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
              <Button variant="outline-light" size="lg" asChild>
                <Link href="/services">Explore Our Services</Link>
              </Button>
            </motion.div>
          </motion.div>

          {/* Right Glass Information Panel */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="glass-navy rounded-[30px] p-6 sm:p-8 space-y-4">
              <div className="pb-3 border-b border-white/15">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-pale-blue/80">
                  Why A2A Laptop Shopp
                </p>
                <h2 className="text-lg font-heading font-semibold text-white mt-1">
                  Professional Laptop Care
                </h2>
              </div>

              <div className="space-y-3.5">
                {highlights.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="flex items-start gap-4 p-4 rounded-[20px] bg-white/8 border border-white/12 transition-colors hover:bg-white/12"
                    >
                      <div className="w-10 h-10 rounded-[14px] bg-blue-accent/25 border border-blue-accent/40 flex items-center justify-center text-pale-blue shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-sm sm:text-base font-heading font-semibold text-white">
                          {item.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-300 mt-0.5 leading-snug">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
