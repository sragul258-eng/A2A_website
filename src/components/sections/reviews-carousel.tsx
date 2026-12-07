"use client";

import Link from "next/link";
import { Star, ExternalLink, ShieldAlert } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import {
  GOOGLE_RATING_SUMMARY,
  UPPER_ROW_REVIEWS,
  LOWER_ROW_REVIEWS,
  type CustomerReview,
} from "@/lib/reviews-data";
import { SITE_CONFIG } from "@/lib/site-config";

function GoogleGIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z"
      />
    </svg>
  );
}

function ReviewCard({ review }: { review: CustomerReview }) {
  return (
    <article className="w-[320px] sm:w-[370px] shrink-0 glass rounded-[24px] p-6 flex flex-col justify-between gap-4 border border-white/85 shadow-glass hover:border-blue-accent/40 transition-colors">
      <div>
        {/* Header: Stars & Google Source Badge */}
        <div className="flex items-center justify-between gap-2 mb-3.5">
          <div
            className="flex items-center gap-0.5 text-amber-500"
            aria-label={`${review.rating} out of 5 stars`}
          >
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className={`w-4 h-4 ${
                  star <= review.rating
                    ? "fill-amber-400 text-amber-400"
                    : "text-slate-300"
                }`}
              />
            ))}
          </div>

          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-pale-blue/80 border border-border text-[11px] font-medium text-navy-primary">
            <GoogleGIcon className="w-3.5 h-3.5" />
            {review.isSample ? "Sample Layout" : "Google Review"}
          </span>
        </div>

        {/* Review Text */}
        <p className="text-sm sm:text-[15px] text-text-primary leading-relaxed line-clamp-4">
          &ldquo;{review.text}&rdquo;
        </p>
      </div>

      {/* Footer: Author & Service Tag */}
      <div className="pt-3 border-t border-border/70 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 rounded-full bg-navy-deep text-white flex items-center justify-center text-xs font-heading font-bold shrink-0">
            {review.initials}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-navy-deep truncate">
              {review.author}
            </p>
            <p className="text-xs text-text-secondary truncate">{review.date}</p>
          </div>
        </div>

        <span className="text-[11px] font-medium text-blue-accent bg-pale-blue px-2.5 py-1 rounded-[10px] shrink-0">
          {review.serviceTag}
        </span>
      </div>
    </article>
  );
}

export function ReviewsCarousel() {
  const upperLoop = [...UPPER_ROW_REVIEWS, ...UPPER_ROW_REVIEWS];
  const lowerLoop = [...LOWER_ROW_REVIEWS, ...LOWER_ROW_REVIEWS];

  const hasGoogleLink = Boolean(SITE_CONFIG.googleReviewsUrl);

  return (
    <Section className="bg-white overflow-hidden">
      {/* Subtle Ambient Glow */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[360px] bg-pale-blue/70 blur-[110px] rounded-full pointer-events-none"
      />

      <SectionHeader
        eyebrow="Google Reviews"
        title="Trusted by Customers. Driven by Experience."
        description="Every customer interaction is an opportunity to deliver reliable service and build lasting trust."
      />

      {/* Google Rating Summary Panel */}
      <div className="max-w-4xl mx-auto mb-12">
        <div className="glass-card-tint rounded-[28px] p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
            <div className="w-14 h-14 rounded-[18px] bg-white shadow-soft border border-border flex items-center justify-center shrink-0">
              <GoogleGIcon className="w-7 h-7" />
            </div>

            <div>
              {GOOGLE_RATING_SUMMARY.isVerified &&
              GOOGLE_RATING_SUMMARY.rating !== null ? (
                <>
                  <div className="flex items-center justify-center sm:justify-start gap-2.5">
                    <span className="text-2xl sm:text-3xl font-heading font-bold text-navy-deep">
                      {GOOGLE_RATING_SUMMARY.rating.toFixed(1)}
                    </span>
                    <div className="flex items-center gap-0.5">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star
                          key={s}
                          className="w-4 h-4 fill-amber-400 text-amber-400"
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-text-secondary mt-1">
                    Verified Google Rating based on{" "}
                    <strong className="text-navy-deep">
                      {GOOGLE_RATING_SUMMARY.totalCount}
                    </strong>{" "}
                    customer reviews
                  </p>
                </>
              ) : (
                <>
                  <div className="flex items-center justify-center sm:justify-start gap-2">
                    <ShieldAlert className="w-4 h-4 text-blue-accent shrink-0" />
                    <span className="text-sm font-semibold text-navy-deep">
                      Sample Review Preview
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-text-secondary mt-1 max-w-md">
                    Verified Google rating and review count will appear here
                    once connected. Cards below show clearly labelled sample
                    data.
                  </p>
                </>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            {hasGoogleLink ? (
              <Button variant="solid" size="md" asChild>
                <a
                  href={SITE_CONFIG.googleReviewsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View on Google
                  <ExternalLink className="w-4 h-4" />
                </a>
              </Button>
            ) : (
              <Button variant="outline" size="md" asChild>
                <Link href="/reviews">View All Reviews</Link>
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Two-Row Animated Marquee */}
      <div className="marquee-wrapper relative -mx-5 sm:-mx-8 space-y-6">
        {/* Edge Fade Masks */}
        <div
          aria-hidden="true"
          className="hidden sm:block pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-white to-transparent z-10"
        />
        <div
          aria-hidden="true"
          className="hidden sm:block pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-white to-transparent z-10"
        />

        {/* UPPER ROW: Left to Right */}
        <div className="overflow-x-auto md:overflow-hidden no-scrollbar py-2">
          <div className="animate-marquee-ltr gap-6 px-4">
            {upperLoop.map((review, index) => (
              <ReviewCard key={`upper-${review.id}-${index}`} review={review} />
            ))}
          </div>
        </div>

        {/* LOWER ROW: Right to Left */}
        <div className="overflow-x-auto md:overflow-hidden no-scrollbar py-2">
          <div className="animate-marquee-rtl gap-6 px-4">
            {lowerLoop.map((review, index) => (
              <ReviewCard key={`lower-${review.id}-${index}`} review={review} />
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
