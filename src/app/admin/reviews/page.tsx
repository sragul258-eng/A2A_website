"use client";

import Link from "next/link";
import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { Search, Star, Users, Trash2 } from "lucide-react";

// Sample data for frontend development only. Replace with real Supabase data before production.
const reviews = [
  { id: 1, name: "Sample Customer", rating: 5, text: "Excellent service. My laptop was repaired quickly.", status: "Pending", date: "Today" },
  { id: 2, name: "Sample Customer", rating: 4, text: "Professional and transparent pricing.", status: "Approved", date: "Yesterday" },
  { id: 3, name: "Sample Customer", rating: 5, text: "Great communication throughout.", status: "Approved", date: "2 days ago" },
];

const statusColors: Record<string, string> = {
  Pending: "bg-amber-100 text-amber-700",
  Approved: "bg-emerald-100 text-emerald-700",
  Rejected: "bg-red-100 text-red-700",
};

export default function ReviewsPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading font-bold text-navy-deep text-2xl">Reviews</h1>
          <p className="text-text-secondary">Manage customer reviews.</p>
        </div>
      </div>

      <GlassCard variant="soft" className="p-6">
        <div className="relative mb-6">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
          <input
            type="text"
            placeholder="Search reviews..."
            className="glass-soft rounded-lg pl-10 pr-4 py-3 border w-full text-sm text-navy-deep focus:border-blue-accent focus:outline-none"
          />
        </div>

        <div className="space-y-4">
          {reviews.map((review) => (
            <div key={review.id} className="border-b border-border pb-4 last:border-0">
              <div className="flex justify-between items-start mb-2">
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-text-secondary" />
                  <span className="font-medium text-navy-deep">{review.name}</span>
                </div>
                <span className={`text-xs font-medium px-2 py-1 rounded-full ${statusColors[review.status]}`}>
                  {review.status}
                </span>
              </div>
              <div className="flex items-center gap-1 mb-3 text-yellow-500">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className={`w-4 h-4 ${s <= review.rating ? "fill" : ""}`} />
                ))}
              </div>
              <p className="text-text-secondary text-sm mb-2">{review.text}</p>
              <div className="flex items-center gap-2 text-xs text-text-secondary">
                <span>{review.date}</span>
                <Button variant="ghost" size="sm" asChild>
                  <Link href={`/admin/reviews/${review.id}`}>Edit</Link>
                </Button>
                <Button variant="ghost" size="sm" className="text-red-500" onClick={() => {}}>
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          ))}
          {reviews.length === 0 && (
            <div className="text-center py-12 text-text-secondary">
              <Users className="w-8 h-8 mx-auto mb-3 opacity-50" />
              <p>No reviews found.</p>
            </div>
          )}
        </div>
      </GlassCard>

      <div className="bg-navy-deep/5 rounded-2xl p-6 border border-border">
        <div className="flex items-start gap-3">
          <Star className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
          <div>
            <p className="font-medium text-navy-deep">Frontend prototype notice</p>
            <p className="text-sm text-text-secondary">
              Reviews are sample data. Only publish genuine, consented customer reviews. Connect Supabase for real review management before production.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
