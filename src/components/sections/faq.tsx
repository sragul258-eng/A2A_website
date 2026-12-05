"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronUp } from "lucide-react";
import { fadeInUp } from "../ui/motion";
import { Section, SectionHeader } from "../ui/section";

const faqs = [
  {
    q: "Which laptop brands do you service?",
    a:
      "We service all major laptop brands including Dell, HP, Lenovo, Apple MacBook, Acer, Asus, and MSI. If you're unsure, get in touch and we'll confirm.",
  },
  {
    q: "Do I need to book an appointment?",
    a:
      "Walk-ins are welcome, but booking ahead helps us allocate an engineer and parts in advance. Use our booking form or call us.",
  },
  {
    q: "How much does laptop servicing cost?",
    a:
      "Cost depends on the issue and laptop model. We provide a clear estimate after diagnosis, and work only proceeds with your approval.",
  },
  {
    q: "How long does a repair take?",
    a:
      "Most common repairs are completed within 1–3 business days. Chip-level or parts-dependent repairs may take longer — we'll give you a realistic timeline.",
  },
  {
    q: "Can I upgrade my laptop's RAM or SSD?",
    a:
      "Yes. We offer RAM and SSD upgrades on compatible models and will recommend the best option for your needs and budget.",
  },
  {
    q: "How do you handle customer data?",
    a:
      "We do not ask for or store your laptop passwords. Your data remains on your device, and we handle devices with care and confidentiality.",
  },
  {
    q: "How can I contact A2A Laptop Shopp?",
    a:
      "Email us at a2alaptopshopp@gmail.com, message us on WhatsApp, or visit our shop. Contact details are in the footer.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <Section className="bg-bg-soft">
      <SectionHeader
        eyebrow="Frequently asked questions"
        title="Questions? We've Got You Covered."
        description="Straight answers about our service, straight from the team."
      />

      <div className="max-w-3xl mx-auto space-y-3">
        {faqs.map((faq, i) => {
          const isOpen = openIndex === i;
          return (
            <motion.div
              key={i}
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              transition={{ delay: i * 0.08 }}
              className="glass-soft rounded-xl border border-border overflow-hidden"
            >
              <button
                onClick={() =>
                  setOpenIndex(openIndex === i ? null : i)
                }
                className="flex w-full items-center justify-between p-6 text-left hover:bg-white/40 transition-colors"
                aria-expanded={isOpen}
              >
                <span className="font-medium text-navy-deep">{faq.q}</span>
                {isOpen ? (
                  <ChevronUp className="w-4 h-4 text-blue-accent" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-text-secondary" />
                )}
              </button>
              <AnimatePresence mode="wait">
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="px-6 pb-6"
                  >
                    <p className="text-text-secondary leading-relaxed">
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}
