/**
 * Central Business & Contact Configuration for A2A Laptop Shopp.
 * Configurable values are read from NEXT_PUBLIC_* environment variables.
 * Do not invent missing contact details.
 */
export const SITE_CONFIG = {
  brandName: "A2A Laptop Shopp",
  tagline: "Professional Laptop Care. Built on Trust.",
  description:
    "Professional laptop servicing, expert technical solutions, and customer-focused support — all under one roof.",
  email: "a2alaptopshopp@gmail.com",
  phone: process.env.NEXT_PUBLIC_SHOP_PHONE || "",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP || "",
  address: process.env.NEXT_PUBLIC_SHOP_ADDRESS || "",
  hours: process.env.NEXT_PUBLIC_SHOP_HOURS || "",
  googleReviewsUrl: process.env.NEXT_PUBLIC_GOOGLE_REVIEWS_URL || "",
} as const;

export function getWhatsAppHref(message?: string): string | null {
  const digits = SITE_CONFIG.whatsapp.replace(/[^\d]/g, "");
  if (!digits) return null;
  const query = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${digits}${query}`;
}
