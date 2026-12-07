"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, MessageCircle, Mail } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { fadeInUp, viewportOnce } from "@/components/ui/motion";
import { SITE_CONFIG, getWhatsAppHref } from "@/lib/site-config";

export function FinalCTA() {
  const whatsappHref = getWhatsAppHref(
    "Hello A2A Laptop Shopp, I need assistance with my laptop."
  );

  return (
    <Section className="bg-white">
      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="relative rounded-[32px] overflow-hidden bg-gradient-to-br from-navy-deep via-navy-primary to-navy-secondary p-8 sm:p-12 md:p-16 text-center shadow-navy"
      >
        {/* Ambient lighting effects */}
        <div
          aria-hidden="true"
          className="absolute -top-24 -left-24 w-80 h-80 rounded-full bg-blue-accent/30 blur-3xl pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-pale-blue/15 blur-3xl pointer-events-none"
        />

        <div className="relative z-10 max-w-2xl mx-auto">
          <div className="glass-navy rounded-[28px] p-6 sm:p-10">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-semibold uppercase tracking-[0.14em] text-pale-blue mb-5">
              Ready to Help
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-heading font-bold text-white leading-[1.15] mb-4">
              Let&apos;s Get Your Laptop Back on Track.
            </h2>

            <p className="text-base sm:text-lg text-slate-200 leading-relaxed mb-8">
              Connect with our team and find the right technical solution for
              your laptop.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                variant="glass"
                size="lg"
                asChild
                className="w-full sm:w-auto font-semibold"
              >
                <Link href="/book">
                  Book a Service
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>

              {whatsappHref ? (
                <Button
                  variant="outline-light"
                  size="lg"
                  asChild
                  className="w-full sm:w-auto"
                >
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Chat on WhatsApp
                  </a>
                </Button>
              ) : (
                <Button
                  variant="outline-light"
                  size="lg"
                  asChild
                  className="w-full sm:w-auto"
                >
                  <a href={`mailto:${SITE_CONFIG.email}`}>
                    <Mail className="w-4 h-4" />
                    Email Our Team
                  </a>
                </Button>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </Section>
  );
}
