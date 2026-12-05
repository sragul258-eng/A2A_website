"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Laptop, Phone, MessageCircle } from "lucide-react";
import { Button } from "../ui/button";

const links = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About Us" },
  { href: "/reviews", label: "Reviews" },
  { href: "/book", label: "Book a Service" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const glass = scrolled
    ? "glass border-b border-border/50 shadow-glass"
    : "border-b border-border/30";

  return (
    <nav ref={navRef} className={`sticky top-0 z-50 ${glass}`}>
      <div className="section-inner flex items-center justify-between h-20">
        <Link
          href="/"
          className="flex items-center gap-2 font-heading text-xl font-bold tracking-tight text-navy-deep"
          aria-label="A2A Laptop Shopp homepage"
        >
          <div className="w-8 h-8 rounded-lg bg-navy-deep flex items-center justify-center text-white shadow-sm">
            <Laptop className="w-5 h-5" />
          </div>
          <span className="text-navy-deep">A2A</span>{" "}
          <span className="text-blue-accent">Laptop Shopp</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-text-secondary transition-colors hover:text-blue-accent"
            >
              {link.label}
            </Link>
          ))}
          <Button variant="glass" size="sm" asChild>
            <Link href="/book">Book a Service</Link>
          </Button>
        </div>

        <button
          className="md:hidden p-2 text-text-secondary hover:text-navy-deep"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden glass border-b border-border/40 z-40"
            id="mobile-menu"
          >
            <div className="p-6 space-y-4">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block py-3 text-lg font-medium text-navy-deep hover:text-blue-accent transition-colors"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <Button
                variant="solid"
                className="w-full"
                asChild
                onClick={() => setOpen(false)}
              >
                <Link href="/book">Book a Service</Link>
              </Button>
              <div className="pt-6 border-t border-border/50 flex items-center gap-3 text-text-secondary text-sm">
                <Phone className="w-4 h-4" />
                <span>a2alaptopshopp@gmail.com</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
