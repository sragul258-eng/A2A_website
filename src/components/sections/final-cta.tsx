"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { fadeInUp } from "../ui/motion";
import { Section } from "../ui/section";
import { Button } from "../ui/button";
import { Mail, Phone, MessageCircle } from "lucide-react";

export function FinalCTA() {
  return (
    <Section className="bg-navy-deep">
      <div className="glass-soft rounded-2xl p-10 md:p-14 border border-white/10 text-center">
        <motion.div variants={fadeInUp} initial="hidden" animate="visible">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
            Let's Get Your Laptop Back on Track.
          </h2>
          <p className="text-slate-300 mb-10 max-w-2xl mx-auto leading-relaxed">
            Have a laptop issue or planning an upgrade? Connect with our team
            and let us help you find the right solution.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="solid" size="lg" asChild className="shadow-lg shadow-blue-accent/30">
              <Link href="/book">Book a Service</Link>
            </Button>
            <Button variant="outline" size="lg" asChild className="border-white/20 text-white hover:bg-white/10">
              <Link href="https://wa.me" target="_blank" rel="noopener noreferrer">
                Chat on WhatsApp
              </Link>
            </Button>
          </div>
        </motion.div>

        <div className="mt-12 pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3 text-left">
            <div className="w-10 h-10 rounded-lg bg-blue-accent flex items-center justify-center text-white">
              <LaptopIcon />
            </div>
            <div>
              <p className="font-semibold text-white">A2A Laptop Shopp</p>
              <p className="text-xs text-slate-400">Professional Laptop Care</p>
            </div>
          </div>
          <div className="flex gap-6 text-sm text-slate-300">
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4" />
              <a href="mailto:a2alaptopshopp@gmail.com" className="hover:text-white transition-colors">
                a2alaptopshopp@gmail.com
              </a>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

function LaptopIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="w-5 h-5"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
      />
    </svg>
  );
}
