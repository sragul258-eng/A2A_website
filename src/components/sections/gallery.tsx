"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Expand, X } from "lucide-react";
import { fadeInUp, staggerChildren, viewportOnce } from "@/components/ui/motion";
import { Section, SectionHeader } from "@/components/ui/section";
import { SafeImage } from "@/components/ui/safe-image";
import { SITE_IMAGES } from "@/lib/images";
import { cn } from "@/lib/utils";

type GalleryItem = (typeof SITE_IMAGES.gallery)[number];

export function Gallery() {
  const [selected, setSelected] = useState<GalleryItem | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selected]);

  return (
    <Section className="bg-bg-soft">
      <SectionHeader
        eyebrow="Our Technical Work"
        title="The Work Behind Every Reliable Repair."
        description="Illustrative hardware and servicing photography. Genuine A2A workshop photos will be added with customer consent."
      />

      {/* Balanced 4-column asymmetric grid (2+1+1 on row 1, 2+1+1 on row 2) */}
      <motion.div
        variants={staggerChildren}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
      >
        {SITE_IMAGES.gallery.map((item) => (
          <motion.button
            type="button"
            key={item.id}
            variants={fadeInUp}
            onClick={() => setSelected(item)}
            className={cn(
              "group relative rounded-[24px] overflow-hidden border border-white/80 shadow-soft hover:shadow-navy transition-all duration-300 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-accent",
              item.featured
                ? "sm:col-span-2 aspect-[16/10] lg:aspect-auto lg:h-[320px]"
                : "aspect-[4/3] lg:aspect-auto lg:h-[320px]"
            )}
          >
            <SafeImage
              src={item.src}
              alt={item.alt}
              fill
              sizes={
                item.featured
                  ? "(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 50vw"
                  : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              }
              className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/90 via-navy-deep/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300" />

            <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/15 backdrop-blur-md border border-white/25 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <Expand className="w-4 h-4" />
            </div>

            <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-2">
              <div>
                <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-pale-blue mb-1">
                  {item.category}
                </span>
                <p className="text-sm sm:text-base font-heading font-semibold text-white">
                  {item.label}
                </p>
              </div>
            </div>
          </motion.button>
        ))}
      </motion.div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={selected.label}
            className="fixed inset-0 z-50 flex items-center justify-center bg-navy-deep/85 backdrop-blur-md p-4 sm:p-6"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-4xl glass-navy rounded-[28px] p-4 sm:p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="absolute top-5 right-5 z-20 w-10 h-10 rounded-full bg-navy-deep/80 border border-white/25 text-white flex items-center justify-center hover:bg-blue-accent transition-colors cursor-pointer"
                aria-label="Close lightbox"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative w-full h-[55vh] sm:h-[65vh] rounded-[20px] overflow-hidden bg-navy-deep">
                <SafeImage
                  src={selected.src}
                  alt={selected.alt}
                  fill
                  sizes="(max-width: 1024px) 95vw, 900px"
                  className="object-contain"
                />
              </div>

              <div className="pt-4 px-2 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-pale-blue">
                    {selected.category}
                  </span>
                  <h3 className="text-lg font-heading font-semibold text-white">
                    {selected.label}
                  </h3>
                </div>
                <p className="text-xs text-slate-300">
                  Illustrative technical photography
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}
