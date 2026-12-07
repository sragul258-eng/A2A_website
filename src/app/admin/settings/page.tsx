"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { SITE_CONFIG } from "@/lib/site-config";

const inputClass =
  "w-full rounded-[14px] border border-border bg-white/90 px-4 py-2.5 text-sm text-navy-deep focus:border-blue-accent focus:outline-none";

export default function SettingsPage() {
  const [formData, setFormData] = useState({
    shopName: SITE_CONFIG.brandName,
    email: SITE_CONFIG.email,
    phone: SITE_CONFIG.phone,
    whatsapp: SITE_CONFIG.whatsapp,
    address: SITE_CONFIG.address,
    hours: SITE_CONFIG.hours,
  });
  const [saved, setSaved] = useState(false);

  const handleChange = (key: keyof typeof formData, value: string) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    setSaved(false);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem("a2a_settings", JSON.stringify(formData));
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h2 className="font-heading font-bold text-navy-deep text-2xl">
          Business Settings
        </h2>
        <p className="text-sm text-text-secondary">
          Configure public contact details for the footer and booking page.
        </p>
      </div>

      <form onSubmit={handleSave}>
        <GlassCard variant="strong" className="p-6 sm:p-8 space-y-5">
          <div>
            <label className="block text-sm font-medium text-navy-deep mb-1.5">
              Shop Name
            </label>
            <input
              type="text"
              value={formData.shopName}
              onChange={(e) => handleChange("shopName", e.target.value)}
              className={inputClass}
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-navy-deep mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => handleChange("email", e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-navy-deep mb-1.5">
                Phone Number
              </label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => handleChange("phone", e.target.value)}
                className={inputClass}
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-navy-deep mb-1.5">
                WhatsApp Number
              </label>
              <input
                type="tel"
                value={formData.whatsapp}
                onChange={(e) => handleChange("whatsapp", e.target.value)}
                placeholder="Include country code"
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-navy-deep mb-1.5">
                Working Hours
              </label>
              <input
                type="text"
                value={formData.hours}
                onChange={(e) => handleChange("hours", e.target.value)}
                placeholder="e.g., Mon–Sat, 9:30 AM – 7:00 PM"
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-navy-deep mb-1.5">
              Shop Address
            </label>
            <textarea
              rows={3}
              value={formData.address}
              onChange={(e) => handleChange("address", e.target.value)}
              className={inputClass}
            />
          </div>

          <div className="flex items-center justify-between gap-4 pt-2">
            <Button type="submit" variant="solid" size="md">
              Save Settings
            </Button>
            {saved && (
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-accent">
                <CheckCircle2 className="w-4 h-4" />
                Saved locally
              </span>
            )}
          </div>
        </GlassCard>
      </form>
    </div>
  );
}
