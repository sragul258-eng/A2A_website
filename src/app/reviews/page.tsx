"use client";

import { useState } from "react";
import Link from "next/link";
import { Star, ExternalLink, ShieldAlert, ArrowRight, MessageCircle } from "lucide-react";
import { Navbar } from "@/components/navigation/navbar";
import { Footer } from "@/components/sections/footer";
import { Section, SectionHeader } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import {
  GOOGLE_RATING_SUMMARY,
  UPPER_ROW_REVIEWS,
  LOWER_ROW_REVIEWS,
} from "@/lib/reviews-data";
import { SITE_CONFIG, getWhatsAppHref } from "@/lib/site-config";
import { cn } from "@/lib/utils";

const allReviews = [...UPPER_ROW_REVIEWS, ...LOWER_ROW_REVIEWS];

export default function ReviewsPage() {
  const [filterRating, setFilterRating] = useState<"all" | 5 | 4>("all");
  const whatsappHref = getWhatsAppHref(
    "Hello A2A Laptop Shopp, I would like to share feedback or ask about a service."
  );

  const filtered = allReviews.filter((r) =>
    filterRating === "all" ? true : r.rating === filterRating
  );

  return (
    <div className="flex flex-col flex-1">
      <Navbar />
      <main id="main-content" className="flex-1">
        {/* Hero */}
        <section className="relative bg-navy-deep pt-32 pb-16 sm:pt-36 sm:pb-20 overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(57,119,197,0.3),transparent_60%)] pointer-events-none"
          />
          <div className="section-inner relative z-10">
            <SectionHeader
              eyebrow="Customer Feedback"
              title="Trust Built Through Every Experience."
              description="Honest customer feedback drives how we diagnose, communicate, and care for every laptop."
              theme="dark"
              className="mb-0"
            />
          </div>
        </section>

        {/* Google Rating Summary */}
        <Section className="bg-bg-soft pb-8">
          <div className="glass-card-tint rounded-[28px] p-8 sm:p-10 max-w-4xl mx-auto text-center">
            {GOOGLE_RATING_SUMMARY.isVerified &&
            GOOGLE_RATING_SUMMARY.rating !== null ? (
              <>
                <div className="flex justify-center gap-1.5 mb-3">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star
                      key={s}
                      className="w-6 h-6 fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>
                <p className="text-3xl font-heading font-bold text-navy-deep mb-2">
                  {GOOGLE_RATING_SUMMARY.rating.toFixed(1)} / 5.0
                </p>
                <p className="text-text-secondary">
                  Based on {GOOGLE_RATING_SUMMARY.totalCount} verified Google
                  reviews.
                </p>
              </>
            ) : (
              <>
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pale-blue border border-blue-accent/20 text-xs font-semibold text-navy-deep mb-4">
                  <ShieldAlert className="w-4 h-4 text-blue-accent" />
                  Sample Review Data
                </div>
                <h2 className="font-heading font-bold text-navy-deep text-2xl mb-3">
                  Verified Google Rating Coming Soon
                </h2>
                <p className="text-text-secondary max-w-xl mx-auto text-sm sm:text-base">
                  Sample review cards are shown below for layout preview. No
                  Google rating or review count is claimed until verified.
                </p>
              </>
            )}

            <div className="mt-7 flex flex-wrap justify-center gap-4">
              <Button asChild variant="solid" size="md">
                <Link href="/book">
                  Book a Service
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
              {SITE_CONFIG.googleReviewsUrl && (
                <Button asChild variant="outline" size="md">
                  <a
                    href={SITE_CONFIG.googleReviewsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Leave a Google Review
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </Button>
              )}
            </div>
          </div>
        </Section>

        {/* Filter & Review Grid */}
        <Section className="bg-white">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <h2 className="font-heading font-bold text-navy-deep text-2xl">
              Customer Testimonials
            </h2>
            <div className="flex items-center gap-2">
              {[
                { key: "all", label: "All Reviews" },
                { key: 5, label: "5 Stars" },
                { key: 4, label: "4 Stars" },
              ].map((tab) => (
                <button
                  key={String(tab.key)}
                  type="button"
                  onClick={() => setFilterRating(tab.key as "all" | 5 | 4)}
                  className={cn(
                    "px-4 py-2 rounded-[14px] text-xs sm:text-sm font-medium transition-colors cursor-pointer",
                    filterRating === tab.key
                      ? "bg-navy-deep text-white"
                      : "bg-bg-soft text-text-secondary hover:bg-pale-blue hover:text-navy-deep"
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((review) => (
              <article
                key={review.id}
                className="glass rounded-[24px] p-7 flex flex-col justify-between gap-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star
                          key={s}
                          className={`w-4 h-4 ${
                            s <= review.rating
                              ? "fill-amber-400 text-amber-400"
                              : "text-slate-300"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-pale-blue text-navy-primary">
                      {review.isSample ? "Sample" : "Google"}
                    </span>
                  </div>

                  <p className="text-text-primary text-sm sm:text-base leading-relaxed">
                    &ldquo;{review.text}&rdquo;
                  </p>
                </div>

                <div className="pt-4 border-t border-border flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-navy-deep text-white flex items-center justify-center text-xs font-bold">
                      {review.initials}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-navy-deep">
                        {review.author}
                      </p>
                      <p className="text-xs text-text-secondary">
                        {review.date}
                      </p>
                    </div>
                  </div>
                  <span className="text-[11px] font-medium text-blue-accent bg-pale-blue px-2.5 py-1 rounded-[10px]">
                    {review.serviceTag}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </Section>

        {/* Bottom CTA */}
        <Section className="bg-bg-soft">
          <div className="rounded-[32px] bg-gradient-to-br from-navy-deep via-navy-primary to-navy-secondary p-8 sm:p-14 text-center text-white max-w-4xl mx-auto shadow-navy">
            <h2 className="font-heading font-bold text-white text-2xl sm:text-3xl mb-3">
              Share Your Experience
            </h2>
            <p className="text-slate-300 max-w-lg mx-auto mb-8">
              We welcome genuine feedback from our customers. Your review helps
              others find reliable, transparent laptop service.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="glass" size="lg" asChild>
                <Link href="/book">
                  Book a Service
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
              {whatsappHref && (
                <Button variant="outline-light" size="lg" asChild>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Message on WhatsApp
                  </a>
                </Button>
              )}
            </div>
          </div>
        </Section>
      </main>
      <Footer />
    </div>
  );
}
