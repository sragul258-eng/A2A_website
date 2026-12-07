"use client";

import Link from "next/link";
import {
  Mail,
  Phone,
  Clock,
  MapPin,
  MessageCircle,
  Laptop,
} from "lucide-react";
import { SITE_CONFIG, getWhatsAppHref } from "@/lib/site-config";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "About Us", href: "/about" },
  { label: "Reviews", href: "/reviews" },
  { label: "Book a Service", href: "/book" },
];

const serviceLinks = [
  { label: "Chip-Level Service", href: "/services#chip-level" },
  { label: "Hardware Upgrades", href: "/services#hardware-upgrades" },
  { label: "Laptop Maintenance", href: "/services#laptop-maintenance" },
  { label: "Software Solutions", href: "/services#software-solutions" },
  { label: "Screen & Keyboard Repair", href: "/services#screen-keyboard" },
  { label: "Power & Charging Issues", href: "/services#power-charging" },
];

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms and Conditions", href: "/terms" },
];

export function Footer() {
  const whatsappHref = getWhatsAppHref(
    "Hello A2A Laptop Shopp, I would like to enquire about a laptop service."
  );

  return (
    <footer className="relative bg-navy-deep text-white overflow-hidden">
      {/* Subtle top ambient glow */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[720px] h-[220px] bg-blue-accent/15 blur-[100px] pointer-events-none"
      />

      <div className="section-inner relative z-10 pt-16 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 font-heading text-xl font-bold tracking-tight text-white"
            >
              <div className="w-9 h-9 rounded-[12px] bg-blue-accent/20 border border-white/15 flex items-center justify-center text-pale-blue">
                <Laptop className="w-5 h-5" />
              </div>
              <span>
                A2A <span className="text-pale-blue">Laptop Shopp</span>
              </span>
            </Link>
            <p className="text-sm font-medium text-pale-blue/90">
              {SITE_CONFIG.tagline}
            </p>
            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              {SITE_CONFIG.description}
            </p>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-pale-blue mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Links */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-pale-blue mb-4">
              Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {serviceLinks.map((service) => (
                <li key={service.href}>
                  <Link
                    href={service.href}
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-pale-blue mb-4">
              Contact
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-blue-accent shrink-0 mt-0.5" />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="text-slate-300 hover:text-white transition-colors break-all"
                >
                  {SITE_CONFIG.email}
                </a>
              </li>

              {SITE_CONFIG.phone && (
                <li className="flex items-start gap-2.5">
                  <Phone className="w-4 h-4 text-blue-accent shrink-0 mt-0.5" />
                  <a
                    href={`tel:${SITE_CONFIG.phone}`}
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    {SITE_CONFIG.phone}
                  </a>
                </li>
              )}

              {whatsappHref && (
                <li className="flex items-start gap-2.5">
                  <MessageCircle className="w-4 h-4 text-blue-accent shrink-0 mt-0.5" />
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    Chat on WhatsApp
                  </a>
                </li>
              )}

              {SITE_CONFIG.address && (
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-blue-accent shrink-0 mt-0.5" />
                  <span className="text-slate-300 leading-snug">
                    {SITE_CONFIG.address}
                  </span>
                </li>
              )}

              {SITE_CONFIG.hours && (
                <li className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-blue-accent shrink-0 mt-0.5" />
                  <span className="text-slate-300">{SITE_CONFIG.hours}</span>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-400">
          <p>
            © 2026 {SITE_CONFIG.brandName}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {legalLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="hover:text-white transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
