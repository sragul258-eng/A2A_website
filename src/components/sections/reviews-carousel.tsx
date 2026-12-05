"use client";

import { motion } from "framer-motion";
import { fadeInUp } from "../ui/motion";
import { Section, SectionHeader } from "../ui/section";

// NOTE: These are clearly-labelled samples for frontend development.
// Replace with genuine, consented customer reviews before launch.
// Do not invent ratings, names, or review counts.
const testimonials = [
  {
    sample: true,
    rating: 5,
    text:
      "Excellent service. My laptop was diagnosed quickly and repaired with clear communication throughout.",
    source: "Sample review — replace with genuine customer feedback",
  },
  {
    sample: true,
    rating: 5,
    text:
      "Professional and transparent. They explained the issue and cost before starting any work.",
    source: "Sample review — replace with genuine customer feedback",
  },
  {
    sample: true,
    rating: 4,
    text:
      "Fast turnaround on my SSD upgrade. The laptop feels like new again.",
    source: "Sample review — replace with genuine customer feedback",
  },
];

export function ReviewsCarousel() {
  return (
    <Section>
      <SectionHeader
        eyebrow="Customer feedback"
        title="Trusted by Customers. Driven by Experience."
        description="Genuine customer reviews only. Sample data shown below — replace with verified testimonials before launch."
      />

      <div className="relative">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          className="flex gap-6 overflow-x-auto scroll-smooth pb-6 no-scrollbar"
        >
          {testimonials.map((t) => (
            <div
              key={t.source}
              className="flex-none w-[340px] shrink-0 glass-soft rounded-2xl p-8 border border-border"
            >
              <div className="flex items-center gap-1 mb-4 text-yellow-500">
                {[1, 2, 3, 4, 5].map((star) => (
                  <span key={star}>
                    {star <= t.rating ? "★" : "☆"}
                  </span>
                ))}
              </div>
              <p className="text-text-secondary leading-relaxed mb-6">
                "{t.text}"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-border flex items-center justify-center text-xs font-semibold text-navy-deep">
                  {t.source.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-medium text-navy-deep">
                    Customer
                  </p>
                  <p className="text-xs text-text-secondary">{t.source}</p>
                </div>
              </div>
            </div>
          ))}
        </motion.div>

        <div className="absolute bottom-0 left-0 right-0 h-4 bg-gradient-to-t from-white/80 to-transparent pointer-events-none" />
      </div>

      <div className="mt-8 text-center">
        <p className="text-text-secondary text-sm">
          Want to share your experience? We welcome genuine feedback from our
          customers.
        </p>
      </div>
    </Section>
  );
}
