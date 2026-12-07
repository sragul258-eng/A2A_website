"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Laptop, Mail, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SITE_CONFIG } from "@/lib/site-config";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About Us" },
  { href: "/reviews", label: "Reviews" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const mobileOpen = openForPath === pathname;

  const setMobileOpen = (next: boolean | ((prev: boolean) => boolean)) => {
    setOpenForPath((prevPath) => {
      const currentlyOpen = prevPath === pathname;
      const shouldOpen = typeof next === "function" ? next(currentlyOpen) : next;
      return shouldOpen ? pathname : null;
    });
  };

  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // At top of Home (dark hero), blend cleanly with hero; otherwise crisp white glass
  const overDarkHero = isHome && !scrolled && !mobileOpen;

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled ? "py-3" : "py-4"
      )}
    >
      <div className="section-inner">
        <nav
          aria-label="Primary navigation"
          className={cn(
            "flex items-center justify-between h-16 px-4 sm:px-6 rounded-[22px] transition-all duration-300",
            overDarkHero
              ? "bg-white/10 backdrop-blur-md border border-white/20 text-white shadow-none"
              : "glass border border-white/85 text-navy-deep shadow-glass"
          )}
        >
          {/* Left: A2A Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 font-heading text-lg sm:text-xl font-bold tracking-tight shrink-0"
            aria-label="A2A Laptop Shopp homepage"
          >
            <div
              className={cn(
                "w-9 h-9 rounded-[12px] flex items-center justify-center shadow-sm transition-colors",
                overDarkHero
                  ? "bg-white/20 text-white border border-white/30"
                  : "bg-navy-deep text-white"
              )}
            >
              <Laptop className="w-5 h-5" />
            </div>
            <span className={overDarkHero ? "text-white" : "text-navy-deep"}>
              A2A{" "}
              <span
                className={
                  overDarkHero ? "text-pale-blue" : "text-blue-accent"
                }
              >
                Laptop Shopp
              </span>
            </span>
          </Link>

          {/* Center: Navigation Links with animated active indicator */}
          <div className="hidden md:flex items-center gap-1.5">
            {navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative px-4 py-2 rounded-[14px] text-sm font-medium transition-colors",
                    isActive
                      ? overDarkHero
                        ? "text-white"
                        : "text-navy-deep font-semibold"
                      : overDarkHero
                        ? "text-white/80 hover:text-white"
                        : "text-text-secondary hover:text-navy-deep"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navbar-active-indicator"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className={cn(
                        "absolute inset-0 rounded-[14px] -z-10",
                        overDarkHero
                          ? "bg-white/20 border border-white/25"
                          : "bg-pale-blue border border-blue-accent/20"
                      )}
                    />
                  )}
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* Right: Book a Service CTA */}
          <div className="hidden md:flex items-center">
            <Button
              variant={overDarkHero ? "glass" : "solid"}
              size="sm"
              asChild
              className="rounded-[14px] h-10 px-5 text-sm"
            >
              <Link href="/book">
                Book a Service
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            className={cn(
              "md:hidden p-2 rounded-[12px] transition-colors",
              overDarkHero
                ? "text-white hover:bg-white/15"
                : "text-navy-deep hover:bg-pale-blue/70"
            )}
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </nav>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="md:hidden mt-2 glass rounded-[24px] border border-white/85 shadow-navy overflow-hidden"
            >
              <div className="p-5 space-y-2">
                {navLinks.map((link) => {
                  const isActive =
                    link.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(link.href);

                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "flex items-center justify-between px-4 py-3 rounded-[14px] text-base font-medium transition-colors",
                        isActive
                          ? "bg-pale-blue text-navy-deep font-semibold"
                          : "text-text-secondary hover:bg-bg-soft hover:text-navy-deep"
                      )}
                    >
                      <span>{link.label}</span>
                      {isActive && (
                        <span className="w-2 h-2 rounded-full bg-blue-accent" />
                      )}
                    </Link>
                  );
                })}

                <div className="pt-3">
                  <Button
                    variant="solid"
                    className="w-full justify-center"
                    size="lg"
                    asChild
                  >
                    <Link href="/book" onClick={() => setMobileOpen(false)}>
                      Book a Service
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </Button>
                </div>

                <div className="pt-4 mt-2 border-t border-border flex items-center gap-2.5 text-xs text-text-secondary px-2">
                  <Mail className="w-4 h-4 text-blue-accent shrink-0" />
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="hover:text-navy-deep transition-colors truncate"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
