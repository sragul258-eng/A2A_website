"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Mail, Phone, Clock, MapPin, MessageCircle } from "lucide-react";

// Configurable contact information — replace with actual values before launch.
// Do not invent missing contact information.
const CONTACT = {
  email: "a2alaptopshopp@gmail.com",
  phone: process.env.NEXT_PUBLIC_SHOP_PHONE || "",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP || "",
  address: process.env.NEXT_PUBLIC_SHOP_ADDRESS || "",
  hours: process.env.NEXT_PUBLIC_SHOP_HOURS || "",
};

const footerLinks = {
  quick: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "About Us", href: "/about" },
    { label: "Reviews", href: "/reviews" },
    { label: "Book a Service", href: "/book" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms and Conditions", href: "/terms" },
  ],
};

export function Footer() {
  const [currentYear, setCurrentYear] = useState<number | null>(null);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="border-t border-border bg-bg-soft">
      <div className="section-inner">
        <div className="grid md:grid-cols-4 gap-12 py-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 font-heading text-xl font-bold tracking-tight text-navy-deep mb-4">
              <span className="text-blue-accent">A2A</span> Laptop Shopp
            </div>
            <p className="text-text-secondary text-sm leading-relaxed max-w-xs">
              Professional laptop servicing, expert technical solutions, and
              customer-focused support — built on trust.
            </p>
          </div>

          {/* Quick navigation */}
          <div>
            <h4 className="font-semibold text-navy-deep mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              {footerLinks.quick.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-text-secondary hover:text-blue-accent transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-navy-deep mb-4">Services</h4>
            <ul className="space-y-2 text-sm">
              {[
                "Chip-Level Service",
                "Hardware Upgrades",
                "Laptop Maintenance",
                "Software Solutions",
                "Screen & Keyboard Repair",
                "Power & Charging Issues",
              ].map((service) => (
                <li key={service}>
                  <a
                    href="/services"
                    className="text-text-secondary hover:text-blue-accent transition-colors"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-navy-deep mb-4">Contact</h4>
            <ul className="space-y-3 text-sm">
              {CONTACT.email && (
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-blue-accent" />
                  <a
                    href={`mailto:${CONTACT.email}`}
                    className="text-text-secondary hover:text-blue-accent transition-colors"
                  >
                    {CONTACT.email}
                  </a>
                </li>
              )}
              {CONTACT.phone && (
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-blue-accent" />
                  <span className="text-text-secondary">{CONTACT.phone}</span>
                </li>
              )}
              {CONTACT.whatsapp && (
                <li className="flex items-center gap-2">
                  <MessageCircle className="w-4 h-4 text-blue-accent" />
                  <a
                    href={`https://wa.me/${CONTACT.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-text-secondary hover:text-blue-accent transition-colors"
                  >
                    WhatsApp
                  </a>
                </li>
              )}
              {CONTACT.address && (
                <li className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-blue-accent mt-0.5" />
                  <span className="text-text-secondary leading-snug">
                    {CONTACT.address}
                  </span>
                </li>
              )}
              {CONTACT.hours && (
                <li className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-blue-accent" />
                  <span className="text-text-secondary">{CONTACT.hours}</span>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="border-t border-border py-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-text-secondary">
          <p>© {currentYear || ""} A2A Laptop Shopp. All rights reserved.</p>
          <div className="flex gap-4">
            {footerLinks.legal.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="hover:text-navy-deep transition-colors"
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
