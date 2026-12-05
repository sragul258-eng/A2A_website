"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";
import { scaleIn } from "../ui/motion";
import { Section, SectionHeader } from "../ui/section";

const galleryItems = [
  {
    id: 1,
    label: "Laptop motherboard servicing",
    image:
      "https://images.unsplash.com/photo-1581092921464-ea7be707a540?q=80&w=1000&auto=format&fit=crop",
    wide: true,
  },
  {
    id: 2,
    label: "Laptop internal cleaning",
    image:
      "https://images.unsplash.com/photo-1555149133-09e916666ca8?q=80&w=800&auto=format&fit=crop",
    wide: false,
  },
  {
    id: 3,
    label: "RAM and SSD upgrades",
    image:
      "https://images.unsplash.com/photo-1591445377439-c5803ac59f65?q=80&w=800&auto=format&fit=crop",
    wide: false,
  },
  {
    id: 4,
    label: "Display replacement",
    image:
      "https://images.unsplash.com/photo-1603424088867-09b3b2b9bf90?q=80&w=1000&auto=format&fit=crop",
    wide: true,
  },
  {
    id: 5,
    label: "Hardware diagnostics",
    image:
      "https://images.unsplash.com/photo-1588812622013-02d5ebf5a84a?q=80&w=800&auto=format&fit=crop",
    wide: false,
  },
  {
    id: 6,
    label: "Laptop component inspection",
    image:
      "https://images.unsplash.com/photo-1550745167-9bc3d3986831?q=80&w=800&auto=format&fit=crop",
    wide: false,
  },
];

export function Gallery() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<typeof galleryItems[0] | null>(null);

  return (
    <Section className="bg-bg-soft">
      <SectionHeader
        eyebrow="Our technical work"
        title="The Work Behind Every Reliable Repair."
        description="Genuine workshop images from A2A Laptop Shopp. Images shown are representative and will be replaced with actual customer work with consent."
      />

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {galleryItems.map((item) => (
          <motion.div
            key={item.id}
            variants={scaleIn}
            initial="hidden"
            animate="visible"
            className="relative group rounded-xl overflow-hidden aspect-[4/5] cursor-pointer"
            whileHover={{ scale: 1.02 }}
            onClick={() => {
              setSelected(item);
              setOpen(true);
            }}
          >
            <Image
              src={item.image}
              alt={item.label}
              fill
              sizes="(max-width: 768px) 100vw, 25vw"
              className="object-cover object-center transition-transform duration-500 group-hover:scale-110"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-navy-deep/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <p className="text-white text-sm font-medium px-4 py-2 bg-white/20 backdrop-blur rounded-lg">
                {item.label}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {open && selected && (
        <Lightbox item={selected} onClose={() => setOpen(false)} />
      )}
    </Section>
  );
}

function Lightbox({ item, onClose }: { item: typeof galleryItems[0]; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9 }}
        animate={{ scale: 1 }}
        exit={{ scale: 0.9 }}
        className="relative max-w-4xl max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white/70 hover:text-white z-10"
          aria-label="Close lightbox"
        >
          ✕
        </button>
        <Image
          src={item.image}
          alt={item.label}
          className="rounded-lg shadow-2xl object-contain max-h-[80vh] w-auto"
          loading="lazy"
        />
        <p className="mt-4 text-center text-slate-300 text-sm">
          {item.label}
        </p>
      </motion.div>
    </motion.div>
  );
}
