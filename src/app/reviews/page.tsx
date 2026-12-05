import { Navbar } from "@/components/navigation/navbar";
import { Footer } from "@/components/sections/footer";
import { Section, SectionHeader } from "@/components/ui/section";
import Link from "next/link";
import { Button } from "@/components/ui/button";

// NOTE: These are clearly-labelled samples for frontend development.
// Replace with genuine, verified customer reviews before launch.
// Do not invent ratings, names, dates, or review counts.
const sampleReviews = [
  {
    rating: 5,
    text:
      "Excellent service. My laptop was diagnosed quickly and repaired with clear communication throughout.",
    source: "Sample review — replace with genuine customer feedback",
    verified: false,
  },
  {
    rating: 5,
    text:
      "Professional and transparent. They explained the issue and cost before starting any work.",
    source: "Sample review — replace with genuine customer feedback",
    verified: false,
  },
  {
    rating: 4,
    text:
      "Fast turnaround on my SSD upgrade. The laptop feels like new again.",
    source: "Sample review — replace with genuine customer feedback",
    verified: false,
  },
];

export default function ReviewsPage() {
  return (
    <div className="flex flex-col flex-1">
      <Navbar />
      <main className="flex-1">
        {/* Page hero */}
        <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden bg-navy-deep">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,#183B67/40,transparent)]" />
          <div className="relative z-10 section-inner px-6 text-center">
            <SectionHeader
              eyebrow="Customer feedback"
              title="Trust Built Through Every Experience."
              className="text-center mx-auto"
            />
          </div>
        </section>

        {/* Rating summary */}
        <Section className="bg-bg-soft">
          <div className="glass-soft rounded-2xl p-10 md:p-16 border border-border text-center mx-auto max-w-3xl">
            <div className="flex justify-center gap-1 mb-6 text-yellow-500">
              {[1, 2, 3, 4, 5].map((s) => (
                <span key={s} className="text-2xl">
                  ★
                </span>
              ))}
            </div>
            <p className="text-lg text-text-secondary">
              Sample data shown — replace with verified customer ratings before
              launch. No Google rating or review count is claimed until
              verified.
            </p>
            <div className="mt-8 flex justify-center gap-4">
              <Button asChild variant="glass" size="sm">
                <Link href="/book">Book a Service</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="sm"
                className="border-white/20 text-white hover:bg-white/10"
              >
                <Link href="#" target="_blank" rel="noopener noreferrer">
                  Leave a Google Review
                </Link>
              </Button>
            </div>
          </div>
        </Section>

        {/* Review cards */}
        <Section>
          <div className="max-w-4xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sampleReviews.map((review, i) => (
              <div
                key={i}
                className="glass-soft rounded-2xl p-8 border border-border"
              >
                <div className="flex items-center gap-2 mb-4 text-yellow-500">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <span key={s}>
                      {s <= review.rating ? "★" : "☆"}
                    </span>
                  ))}
                </div>
                <p className="text-text-secondary leading-relaxed mb-6">
                  "{review.text}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-border flex items-center justify-center text-xs font-semibold text-navy-deep">
                    C
                  </div>
                  <div>
                    <p className="text-sm font-medium text-navy-deep">
                      Customer
                    </p>
                    <p className="text-xs text-text-secondary">
                      {review.source}
                    </p>
                  </div>
                </div>
                {review.verified && (
                  <span className="mt-4 inline-flex items-center gap-1 text-xs text-blue-accent font-medium">
                    Verified customer
                  </span>
                )}
              </div>
            ))}
          </div>
        </Section>

        {/* CTA */}
        <Section className="bg-navy-deep">
          <div className="glass-soft rounded-2xl p-10 md:p-16 border border-white/10 text-center mx-auto max-w-2xl">
            <h3 className="font-heading font-bold text-white text-xl mb-4">
              Share Your Experience
            </h3>
            <p className="text-slate-300 mb-8">
              We welcome genuine feedback from our customers. Your review helps
              others find reliable laptop service.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="solid" size="lg" asChild className="shadow-lg shadow-blue-accent/30">
                <Link href="/book">Book a Service</Link>
              </Button>
              <Button
                variant="outline"
                size="lg"
                asChild
                className="border-white/20 text-white hover:bg-white/10"
              >
                <Link href="https://wa.me" target="_blank" rel="noopener noreferrer">
                  Message on WhatsApp
                </Link>
              </Button>
            </div>
          </div>
        </Section>
      </main>
      <Footer />
    </div>
  );
}
