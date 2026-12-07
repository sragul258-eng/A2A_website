/**
 * Central Image Configuration for A2A Laptop Shopp.
 *
 * All images are locally hosted under `public/images/` and organized by section.
 * Note: Stock hardware/workshop imagery is illustrative until genuine
 * business photographs are supplied.
 */

export interface ImageAsset {
  readonly src: string;
  readonly alt: string;
  readonly width: number;
  readonly height: number;
  readonly objectPosition?: string;
}

export const SITE_IMAGES = {
  hero: {
    main: {
      src: "/images/hero/laptop-hardware-hero.jpg",
      alt: "Modern laptop internal motherboard, cooling system, and precision hardware architecture",
      width: 2869,
      height: 2160,
      objectPosition: "center center",
    },
  },
  services: {
    chipLevel: {
      src: "/images/services/chip-level.jpg",
      alt: "Precision micro-soldering and chip-level circuit board repair",
      width: 4064,
      height: 2704,
      objectPosition: "center center",
    },
    hardwareUpgrades: {
      src: "/images/services/hardware-upgrades.jpg",
      alt: "High-speed RAM memory modules and NVMe SSD storage drives for laptop upgrades",
      width: 2400,
      height: 1600,
      objectPosition: "center center",
    },
    laptopMaintenance: {
      src: "/images/services/laptop-maintenance.jpg",
      alt: "Laptop CPU cooling fan and heatsink thermal assembly during maintenance",
      width: 1859,
      height: 1327,
      objectPosition: "center center",
    },
    softwareSolutions: {
      src: "/images/services/software-solutions.jpg",
      alt: "Clean laptop keyboard and workstation for operating system and software support",
      width: 3008,
      height: 2000,
      objectPosition: "center center",
    },
    screenKeyboard: {
      src: "/images/services/screen-keyboard.jpg",
      alt: "Close-up of precision laptop keyboard and display hinge assembly",
      width: 3872,
      height: 2592,
      objectPosition: "center center",
    },
    powerCharging: {
      src: "/images/services/power-charging.jpg",
      alt: "Laptop power supply circuitry and charging board components",
      width: 3648,
      height: 2736,
      objectPosition: "center center",
    },
    hardwareRepair: {
      src: "/images/services/hardware-repair.jpg",
      alt: "Complete internal laptop hardware layout prepared for component repair",
      width: 3880,
      height: 2801,
      objectPosition: "center center",
    },
  },
  workshop: {
    whyChooseUs: {
      src: "/images/workshop/workbench-diagnostics.jpg",
      alt: "Illustrative electronics diagnostic workbench and precision testing instruments",
      width: 2629,
      height: 1992,
      objectPosition: "center center",
    },
  },
  about: {
    story: {
      src: "/images/about/workshop-environment.jpg",
      alt: "Illustrative view of laptop memory and motherboard service preparation",
      width: 2560,
      height: 1600,
      objectPosition: "center center",
    },
  },
  gallery: [
    {
      id: "motherboard-servicing",
      label: "Logic Board Inspection",
      category: "Chip-Level",
      src: "/images/gallery/motherboard-servicing.jpg",
      alt: "Illustrative close-up of a laptop logic board and processor circuitry",
      width: 2448,
      height: 3264,
      featured: true,
    },
    {
      id: "internal-cleaning",
      label: "Cooling Fan & Dust Removal",
      category: "Maintenance",
      src: "/images/gallery/internal-cleaning.jpg",
      alt: "Illustrative macro view of laptop cooling fan blades before internal cleaning",
      width: 5472,
      height: 3648,
      featured: false,
    },
    {
      id: "ram-ssd-upgrade",
      label: "NVMe SSD & Memory Upgrade",
      category: "Upgrades",
      src: "/images/gallery/ram-ssd-upgrade.jpg",
      alt: "Illustrative compact system memory and NVMe SSD storage installation",
      width: 2774,
      height: 2773,
      featured: false,
    },
    {
      id: "display-keyboard",
      label: "Display & Hinge Assessment",
      category: "Screen Repair",
      src: "/images/gallery/display-keyboard.jpg",
      alt: "Illustrative laptop display assembly inspected for screen replacement",
      width: 2048,
      height: 1536,
      featured: true,
    },
    {
      id: "cpu-thermal",
      label: "Processor & Thermal Assembly",
      category: "Thermal Care",
      src: "/images/gallery/cpu-thermal.jpg",
      alt: "Illustrative laptop processor die and cooling fan assembly",
      width: 3872,
      height: 2592,
      featured: false,
    },
    {
      id: "micro-soldering",
      label: "Precision Soldering Tools",
      category: "Diagnostics",
      src: "/images/gallery/micro-soldering.jpg",
      alt: "Illustrative fine-tip soldering iron for electronic component servicing",
      width: 2288,
      height: 1712,
      featured: false,
    },
  ] as const,
  reviews: {
    hardwareAccent: {
      src: "/images/reviews/apple-silicon-chip.jpg",
      alt: "Modern laptop processor silicon architecture",
      width: 1287,
      height: 1489,
      objectPosition: "center center",
    },
  },
} as const;
