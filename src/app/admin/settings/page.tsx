"use client";

import { useState } from "react";
import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin, Clock, MessageCircle, AlertTriangle } from "lucide-react";

// Configurable business settings — stored in frontend state for prototype only.
// Replace with real Supabase storage before production.
const defaultSettings = {
  shopName: "A2A Laptop Shopp",
  email: "a2alaptopshopp@gmail.com",
  phone: "",
  whatsapp: "",
  address: "",
  hours: "",
};

export default function SettingsPage() {
  const [formData, setFormData] = useState(defaultSettings);
  const [saved, setSaved] = useState(false);

  const handleChange = (key: string, value: string) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    setSaved(false);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock save to localStorage for prototype
    if (typeof window !== "undefined") {
      localStorage.setItem("a2a_settings", JSON.stringify(formData));
    }
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="space-y-8 max-w-2xl">
      <h1 className="font-heading font-bold text-navy-deep text-2xl">Business Settings</h1>
      <p className="text-text-secondary">
        Configure your shop's public contact information. These values appear on
        the website footer and booking page.
      </p>

      <form onSubmit={handleSave} className="space-y-6">
        <GlassCard variant="soft" className="p-6">
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-navy-deep mb-1">
                Shop Name
              </label>
              <input
                type="text"
                value={formData.shopName}
                onChange={(e) => handleChange("shopName", e.target.value)}
                className="glass-soft rounded-lg px-4 py-3 border w-full text-navy-deep focus:border-blue-accent focus:outline-none"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-navy-deep mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleChange("email", e.target.value)}
                  className="glass-soft rounded-lg px-4 py-3 border w-full text-navy-deep focus:border-blue-accent focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-navy-deep mb-1">
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => handleChange("phone", e.target.value)}
                  className="glass-soft rounded-lg px-4 py-3 border w-full text-navy-deep focus:border-blue-accent focus:outline-none"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-navy-deep mb-1">
                  WhatsApp Number
                </label>
                <input
                  type="tel"
                  value={formData.whatsapp}
                  onChange={(e) => handleChange("whatsapp", e.target.value)}
                  className="glass-soft rounded-lg px-4 py-3 border w-full text-navy-deep focus:border-blue-accent focus:outline-none"
                  placeholder="Include country code"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-navy-deep mb-1">
                  Shop Address
                </label>
                <input
                  type="text"
                  value={formData.address}
                  onChange={(e) => handleChange("address", e.target.value)}
                  className="glass-soft rounded-lg px-4 py-3 border w-full text-navy-deep focus:border-blue-accent focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-navy-deep mb-1">
                Opening Hours
              </label>
              <input
                type="text"
                value={formData.hours}
                onChange={(e) => handleChange("hours", e.target.value)}
                className="glass-soft rounded-lg px-4 py-3 border w-full text-navy-deep focus:border-blue-accent focus:outline-none"
                placeholder="e.g. Mon–Sat 9:00 AM – 6:00 PM"
              />
            </div>
          </div>
        </GlassCard>

        <Button variant="solid" type="submit" disabled={saved}>
          {saved ? "Saved!" : "Save Changes"}
        </Button>

        <div className="bg-navy-deep/5 rounded-2xl p-6 border border-border">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-navy-deep">Frontend prototype notice</p>
              <p className="text-sm text-text-secondary">
                Settings are stored in browser memory only (localStorage). Connect
                Supabase and implement server-side storage before production use.
                Never expose secret keys in client-side code.
              </p>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
