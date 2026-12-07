"use client";

import { useState } from "react";
import { Search, Mail, AlertTriangle } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";

const initialEnquiries = [
  { id: 1, name: "Sample Customer #1", email: "customer@example.com", phone: "Configured via backend", device: "MacBook Pro 14", issue: "Screen replacement", date: "Today" },
  { id: 2, name: "Sample Customer #2", email: "customer@example.com", phone: "Configured via backend", device: "Dell XPS 13", issue: "Overheating service", date: "Yesterday" },
  { id: 3, name: "Sample Customer #3", email: "customer@example.com", phone: "Configured via backend", device: "Lenovo ThinkPad", issue: "SSD upgrade", date: "2 days ago" },
];

export default function EnquiriesPage() {
  const [query, setQuery] = useState("");

  const filtered = initialEnquiries.filter(
    (e) =>
      !query.trim() ||
      e.name.toLowerCase().includes(query.toLowerCase()) ||
      e.device.toLowerCase().includes(query.toLowerCase()) ||
      e.issue.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-heading font-bold text-navy-deep text-2xl">
          Customer Enquiries
        </h2>
        <p className="text-sm text-text-secondary">
          Review and respond to incoming service enquiries.
        </p>
      </div>

      <GlassCard variant="strong" className="p-6">
        <div className="relative mb-6">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search customer, device, or issue..."
            className="w-full rounded-[14px] border border-border bg-white/90 pl-10 pr-4 py-2.5 text-sm text-navy-deep focus:border-blue-accent focus:outline-none"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm border-collapse min-w-[580px]">
            <thead>
              <tr className="border-b border-border text-text-secondary">
                <th className="pb-3 font-medium">Customer</th>
                <th className="pb-3 font-medium">Contact</th>
                <th className="pb-3 font-medium">Device</th>
                <th className="pb-3 font-medium">Issue</th>
                <th className="pb-3 font-medium text-right">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/70">
              {filtered.map((e) => (
                <tr
                  key={e.id}
                  className="hover:bg-pale-blue/35 transition-colors"
                >
                  <td className="py-4 font-medium text-navy-deep">{e.name}</td>
                  <td className="py-4 text-text-secondary">
                    <a
                      href={`mailto:${e.email}`}
                      className="inline-flex items-center gap-1.5 text-blue-accent hover:underline"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      {e.email}
                    </a>
                  </td>
                  <td className="py-4 text-text-secondary">{e.device}</td>
                  <td className="py-4 text-text-secondary">{e.issue}</td>
                  <td className="py-4 text-right text-text-secondary">
                    {e.date}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <p className="text-center py-8 text-sm text-text-secondary">
              No enquiries match your search.
            </p>
          )}
        </div>
      </GlassCard>

      <div className="glass-soft rounded-[20px] p-5 flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
        <p className="text-sm text-text-secondary">
          Enquiries shown are sample data for frontend development. Connect
          server-side storage before production use.
        </p>
      </div>
    </div>
  );
}
