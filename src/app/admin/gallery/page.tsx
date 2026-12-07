"use client";

import Link from "next/link";
import { Plus, Trash2, Image as ImageIcon } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { SafeImage } from "@/components/ui/safe-image";
import { SITE_IMAGES } from "@/lib/images";

export default function AdminGalleryPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-heading font-bold text-navy-deep text-2xl">
            Gallery
          </h2>
          <p className="text-sm text-text-secondary">
            Manage workshop and technical service images.
          </p>
        </div>
        <Button variant="solid" size="md" asChild>
          <Link href="/admin/gallery">
            <Plus className="w-4 h-4" />
            Add Image
          </Link>
        </Button>
      </div>

      <GlassCard variant="strong" className="rounded-[24px] p-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SITE_IMAGES.gallery.map((item) => (
            <div
              key={item.id}
              className="relative rounded-[20px] overflow-hidden border border-border group bg-navy-deep"
            >
              <div className="relative h-48 w-full">
                <SafeImage
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover object-center"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/85 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-pale-blue block">
                  {item.category}
                </span>
                <p className="text-white text-sm font-medium">{item.label}</p>
              </div>
              <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  type="button"
                  aria-label={`Remove ${item.label}`}
                  className="w-8 h-8 rounded-[10px] bg-white/90 text-red-600 flex items-center justify-center hover:bg-white cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </GlassCard>

      <div className="glass-soft rounded-[20px] p-5 flex items-start gap-3">
        <ImageIcon className="w-5 h-5 text-blue-accent shrink-0 mt-0.5" />
        <p className="text-sm text-text-secondary">
          Images shown are local illustrative assets from{" "}
          <code className="text-navy-deep font-mono text-xs">
            public/images/gallery/
          </code>
          . Connect Supabase storage for live uploads in production.
        </p>
      </div>
    </div>
  );
}
