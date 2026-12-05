"use client";

import Link from "next/link";
import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { Search, Image as ImageIcon, Plus, Trash2 } from "lucide-react";

// Sample data for frontend development only. Replace with real Supabase data before production.
const galleryItems = [
  { id: 1, label: "Laptop motherboard servicing", image: "https://images.unsplash.com/photo-1581092921464-ea7be707a540?q=80&w=600&auto=format&fit=crop" },
  { id: 2, label: "Laptop internal cleaning", image: "https://images.unsplash.com/photo-1555149133-09e916666ca8?q=80&w=600&auto=format&fit=crop" },
  { id: 3, label: "RAM and SSD upgrades", image: "https://images.unsplash.com/photo-1591445377439-c5803ac59f65?q=80&w=600&auto=format&fit=crop" },
];

export default function GalleryPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading font-bold text-navy-deep text-2xl">Gallery</h1>
          <p className="text-text-secondary">Manage workshop images.</p>
        </div>
        <Button variant="solid" asChild>
          <Link href="/admin/gallery/new"><Plus className="w-4 h-4 mr-2" />Add Image</Link>
        </Button>
      </div>

      <GlassCard variant="soft" className="p-6">
        <div className="relative mb-6">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
          <input
            type="text"
            placeholder="Search images..."
            className="glass-soft rounded-lg pl-10 pr-4 py-3 border w-full text-sm text-navy-deep focus:border-blue-accent focus:outline-none"
          />
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {galleryItems.map((item) => (
            <div key={item.id} className="relative rounded-xl overflow-hidden border border-border group">
              <ImageIconElement src={item.image} alt={item.label} />
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/70 to-transparent">
                <p className="text-white text-sm font-medium">{item.label}</p>
              </div>
              <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <Button variant="ghost" size="sm" asChild>
                  <Link href={`/admin/gallery/${item.id}`}>
                    <ImageIcon className="w-4 h-4" />
                  </Link>
                </Button>
                <Button variant="ghost" size="sm" className="text-red-500" onClick={() => {}}>
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          ))}
          {galleryItems.length === 0 && (
            <div className="col-span-full text-center py-12 text-text-secondary">
              <ImageIcon className="w-8 h-8 mx-auto mb-3 opacity-50" />
              <p>No gallery images found.</p>
            </div>
          )}
        </div>
      </GlassCard>

      <div className="bg-navy-deep/5 rounded-2xl p-6 border border-border">
        <div className="flex items-start gap-3">
          <AlertTriangleElement className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
          <div>
            <p className="font-medium text-navy-deep">Frontend prototype notice</p>
            <p className="text-sm text-text-secondary">
              Gallery images are sample data. Connect Supabase for real image storage and management before production.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function ImageIconElement({ src, alt }: { src: string; alt: string }) {
  return (
    <img src={src} alt={alt} className="w-full h-48 object-cover" loading="lazy" />
  );
}

function AlertTriangleElement({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={`w-5 h-5 ${className || ""}`}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
      />
    </svg>
  );
}
