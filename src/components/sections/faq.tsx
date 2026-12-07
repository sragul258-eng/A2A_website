"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/section";
import { cn } from "@/lib/utils";

const faqs = [
  {
    question: "Which laptop brands do you service?",
    answer:
      "We service all major laptop brands including Apple MacBook, Dell, HP, Lenovo, Asus, Acer, MSI, and Samsung across Windows, macOS, and Linux systems.",
  },
  {
    question: "Do I need an appointment?",
    answer:
      "Booking online in advance helps us prepare for your device and reduce wait times, though walk-in enquiries are also welcome. Please note that online submissions are service enquiries until confirmed by our team.",
  },
  {
    question: "How much does laptop servicing cost?",
    answer:
      "Service pricing depends on the specific laptop model, fault type, and any replacement parts needed. After initial inspection and diagnosis, we provide a clear, transparent estimate before starting any repair work.",
  },
  {
    question: "How long does a repair take?",
    answer:
      "Routine maintenance, software troubleshooting, and RAM or SSD upgrades are often completed faster, while chip-level motherboard repairs or specialized part replacements take longer depending on diagnostics and part availability.",
  },
  {
    question: "Can I upgrade my RAM or SSD?",
    answer:
      "Yes. We inspect your laptop's hardware compatibility and recommend reliable RAM and NVMe/SATA SSD upgrade options to boost boot times, multitasking, and storage capacity.",
  },
  {
    question: "How do you handle customer data?",
    answer:
      "We treat your privacy seriously. We do not ask for or store your personal passwords unnecessarily, and your files remain on your device unless a drive replacement or OS reinstallation requires an approved backup.",
  },
  {
    question: "How can I contact A2A?",
    answer:
      "You can submit a service enquiry through our Book a Service page, email us at a2alaptopshopp@gmail.com, or reach out via our configured phone and WhatsApp channels.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <Section className="bg-bg-soft">
      <SectionHeader
        eyebrow="Frequently Asked Questions"
        title="Clear Answers Before You Book."
        description="Everything you need to know about our laptop servicing, diagnostics, upgrades, and data care."
      />

      <div className="max-w-3xl mx-auto space-y-3.5">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <div
              key={faq.question}
              className={cn(
                "rounded-[22px] transition-all duration-300 overflow-hidden",
                isOpen
                  ? "glass border-blue-accent/35 shadow-glass"
                  : "glass-soft hover:border-blue-accent/25"
              )}
            >
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : index)}
                aria-expanded={isOpen}
                className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
              >
                <span className="font-heading font-semibold text-base sm:text-lg text-navy-deep">
                  {faq.question}
                </span>
                <span
                  className={cn(
                    "w-9 h-9 rounded-[12px] flex items-center justify-center shrink-0 transition-colors",
                    isOpen
                      ? "bg-navy-deep text-white"
                      : "bg-pale-blue text-navy-deep"
                  )}
                >
                  <ChevronDown
                    className={cn(
                      "w-4 h-4 transition-transform duration-300",
                      isOpen && "rotate-180"
                    )}
                  />
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-5 pt-0 text-sm sm:text-base text-text-secondary leading-relaxed border-t border-border/50 mt-1 pt-4">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
