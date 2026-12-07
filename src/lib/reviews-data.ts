export interface CustomerReview {
  id: string;
  author: string;
  initials: string;
  rating: number;
  date: string;
  text: string;
  serviceTag: string;
  source: "Google" | "Sample";
  isSample: boolean;
}

/**
 * Google Reviews Configuration.
 * Set `isVerified: true` and populate `rating` / `totalCount` only after
 * connecting verified Google Business Profile review data.
 */
export const GOOGLE_RATING_SUMMARY = {
  isVerified: false,
  rating: null as number | null,
  totalCount: null as number | null,
  statusLabel: "Sample Review Preview — Connect Verified Google Reviews",
};

/**
 * Sample development reviews for layout & animation preview.
 * Replace with genuine, consented Google Reviews before launch.
 */
export const UPPER_ROW_REVIEWS: CustomerReview[] = [
  {
    id: "sample-u1",
    author: "Sample Review #1",
    initials: "S1",
    rating: 5,
    date: "Sample data",
    text: "Excellent service. My laptop was diagnosed quickly and repaired with clear communication throughout the entire process.",
    serviceTag: "Chip-Level Repair",
    source: "Sample",
    isSample: true,
  },
  {
    id: "sample-u2",
    author: "Sample Review #2",
    initials: "S2",
    rating: 5,
    date: "Sample data",
    text: "Professional and transparent. They explained the root issue and estimated cost clearly before starting any work.",
    serviceTag: "Motherboard Diagnostics",
    source: "Sample",
    isSample: true,
  },
  {
    id: "sample-u3",
    author: "Sample Review #3",
    initials: "S3",
    rating: 5,
    date: "Sample data",
    text: "Fast turnaround on my NVMe SSD and RAM upgrade. The laptop boots in seconds and feels responsive again.",
    serviceTag: "Hardware Upgrade",
    source: "Sample",
    isSample: true,
  },
  {
    id: "sample-u4",
    author: "Sample Review #4",
    initials: "S4",
    rating: 5,
    date: "Sample data",
    text: "Thorough internal cleaning and thermal paste service solved my overheating and loud fan noise completely.",
    serviceTag: "Thermal Maintenance",
    source: "Sample",
    isSample: true,
  },
];

export const LOWER_ROW_REVIEWS: CustomerReview[] = [
  {
    id: "sample-l1",
    author: "Sample Review #5",
    initials: "S5",
    rating: 5,
    date: "Sample data",
    text: "Clean display replacement with proper hinge alignment. Very careful handling of my work laptop and data.",
    serviceTag: "Screen Replacement",
    source: "Sample",
    isSample: true,
  },
  {
    id: "sample-l2",
    author: "Sample Review #6",
    initials: "S6",
    rating: 5,
    date: "Sample data",
    text: "Fixed a charging port and power IC issue that another shop wanted to replace the entire board for.",
    serviceTag: "Power & Charging",
    source: "Sample",
    isSample: true,
  },
  {
    id: "sample-l3",
    author: "Sample Review #7",
    initials: "S7",
    rating: 4,
    date: "Sample data",
    text: "Honest assessment and practical advice on whether to repair or upgrade. Appreciated the straightforward approach.",
    serviceTag: "Technical Consultation",
    source: "Sample",
    isSample: true,
  },
  {
    id: "sample-l4",
    author: "Sample Review #8",
    initials: "S8",
    rating: 5,
    date: "Sample data",
    text: "Responsive updates from drop-off to collection. My keyboard and OS issues were resolved neatly.",
    serviceTag: "Keyboard & Software",
    source: "Sample",
    isSample: true,
  },
];
