"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { fadeInUp, fadeIn } from "../ui/motion";
import { Button } from "../ui/button";

const trustIndicators = [
  "Professional Technical Support",
  "Transparent Service Process",
  "Customer-Focused Care",
];

export function Hero() {
  return (
    <section className="relative h-[90vh] min-h-[700px] flex items-center justify-center overflow-hidden">
      {/* Background image — full-width cinematic laptop hardware */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1588812622013-02d5ebf5a84a?q=80&w=2000&auto=format&fit=crop"
          alt="Professional laptop servicing workspace"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>
      {/* Dark navy gradient overlay for text contrast */}
      <div className="absolute inset-0 z-1 bg-gradient-to-b from-navy-deep/80 via-navy-deep/60 to-navy-deep/40" />
      {/* Subtle accent glow */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_20%_30%,rgba(57,119,197,0.15),transparent_60%)] pointer-events-none" />

      <div className="relative z-20 section-inner max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-12 gap-12 items-center">
          {/* Content column */}
          <div className="md:col-span-7">
            <motion.div
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              className="mb-6"
            >
              <span className="eyebrow inline-block mb-2">
                A2A Laptop Shopp | Professional Laptop Services
              </span>
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              className="text-5xl md:text-7xl font-bold leading-tight text-white mb-6"
            >
              Your Laptop. Our Expertise.
            </motion.h1>

            <motion.h2
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              className="text-2xl md:text-3xl font-medium text-blue-accent/90 mb-8 max-w-md leading-relaxed"
            >
              Performance starts with the right care.
            </motion.h2>

            <motion.p
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              className="text-lg text-slate-300 mb-10 max-w-md leading-relaxed"
            >
              Professional laptop servicing, expert technical solutions, and
              customer-focused support — all under one roof.
            </motion.p>

            <motion.div
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              className="flex flex-wrap gap-4"
            >
              <Button
                variant="solid"
                size="lg"
                asChild
                className="shadow-lg shadow-blue-accent/20"
              >
                <Link href="/book">Book a Service</Link>
              </Button>
              <Button
                variant="outline"
                size="lg"
                asChild
                className="border-white/30 text-white hover:bg-white/10"
              >
                <Link href="/services">Explore Our Services</Link>
              </Button>
            </motion.div>
          </div>

          {/* Trust indicators — glass panels (no numbering; not a sequence) */}
          <motion.div
            variants={fadeIn}
            initial="hidden"
            animate="visible"
            className="md:col-span-5 md:pl-8 space-y-4"
          >
            {trustIndicators.map((text) => (
              <div
                key={text}
                className="glass-soft rounded-xl p-5 border border-white/20 flex items-center gap-4 shadow-lg"
              >
                <div className="w-10 h-10 rounded-lg bg-blue-accent/10 flex items-center justify-center text-blue-accent">
                  <span className="text-sm font-bold">◆</span>
                </div>
                <p className="text-sm text-slate-200 leading-snug">
                  {text}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator — subtle, no bounce */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: 10 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-white/70 text-xs"
      >
        <span className="block w-1 h-4 rounded-full bg-white/50" />
        <span>Scroll</span>
      </motion.div>
    </section>
  );
}
