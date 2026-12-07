"use client";

import { useState } from "react";
import { Search, Star } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";

const initialReviews = [
  { id: 1, name: "Sample Customer #1", rating: 5, text: "Excellent service. My laptop was repaired quickly.", status: "Pending", date: "Today" },
  { id: 2, name: "Sample Customer #2", rating: 4, text: "Professional and transparent pricing.", status: "Approved", date: "Yesterday" },
  { id: 3, name: "Sample Customer #3", rating: 5, text: "Great communication throughout.", status: "Approved", date: "2 days ago" },
];

const statusColors: Record<string, string> = {
  Pending: "bg-amber-100 text-amber-800 border-amber-200",
  Approved: "bg-emerald-100 text-emerald-800 border-emerald-200",
  Rejected: "bg-red-100 text-red-800 border-red-200",
};

export default function AdminReviewsPage() {
  const [query, setQuery] = useState("");

  const filtered = initialReviews.filter(
    (r) =>
      !query.trim() ||
      r.name.toLowerCase().includes(query.toLowerCase()) ||
      r.text.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-heading font-bold text-navy-deep text-2xl">
          Reviews
        </h2>
        <p className="text-sm text-text-secondary">
          Review and moderate genuine, consented customer feedback.
        </p>
      </div>

      <GlassCard variant="strong" className="p-6">
        <div className="relative mb-6">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search reviews..."
            className="w-full rounded-[14px] border border-border bg-white/90 pl-10 pr-4 py-2.5 text-sm text-navy-deep focus:border-blue-accent focus:outline-none"
          />
        </div>

        <div className="space-y-4">
          {filtered.map((review) => (
            <div
              key={review.id}
              className="rounded-[18px] border border-border bg-white/70 p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <span className="font-heading font-semibold text-navy-deep">
                  {review.name}
                </span>
                <span
                  className={`text-xs font-medium px-2.5 py-1 rounded-full border ${
                    statusColors[review.status] || ""
                  }`}
                >
                  {review.status}
                </span>
              </div>

              <div className="flex items-center gap-1 mb-2.5">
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

              <p className="text-sm text-text-secondary mb-2">{review.text}</p>
              <span className="text-xs text-text-secondary">{review.date}</span>
            </div>
          ))}
          {filtered.length === 0 && (
            <p className="text-center py-8 text-sm text-text-secondary">
              No reviews match your search.
            </p>
          )}
        </div>
      </GlassCard>
    </div>
  );
}
