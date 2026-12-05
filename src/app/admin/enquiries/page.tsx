"use client";

import Link from "next/link";
import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { Search, Mail, Phone, Clock, AlertTriangle } from "lucide-react";

// Sample data for frontend development only. Replace with real Supabase data before production.
const enquiries = [
  { id: 1, name: "Sample Customer", email: "customer@example.com", phone: "+1 234 567 890", device: "MacBook Pro", issue: "Screen replacement", date: "Today" },
  { id: 2, name: "Sample Customer", email: "customer@example.com", phone: "+1 234 567 890", device: "Dell XPS", issue: "Overheating", date: "Yesterday" },
  { id: 3, name: "Sample Customer", email: "customer@example.com", phone: "+1 234 567 890", device: "Lenovo ThinkPad", issue: "SSD upgrade", date: "2 days ago" },
];

export default function EnquiriesPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading font-bold text-navy-deep text-2xl">Customer Enquiries</h1>
          <p className="text-text-secondary">Review and respond to service enquiries.</p>
        </div>
      </div>

      <GlassCard variant="soft" className="p-6">
        <div className="relative mb-6">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
          <input
            type="text"
            placeholder="Search customer name, email, or device..."
            className="glass-soft rounded-lg pl-10 pr-4 py-3 border w-full text-sm text-navy-deep focus:border-blue-accent focus:outline-none"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="border-b border-border text-text-secondary">
                <th className="pb-4 font-medium">Customer</th>
                <th className="pb-4 font-medium">Contact</th>
                <th className="pb-4 font-medium">Device</th>
                <th className="pb-4 font-medium">Issue</th>
                <th className="pb-4 font-medium">Date</th>
                <th className="pb-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {enquiries.map((e) => (
                <tr key={e.id} className="hover:bg-bg-soft transition-colors">
                  <td className="py-4 font-medium text-navy-deep">{e.name}</td>
                  <td className="py-4 text-text-secondary">
                    <div className="flex flex-col gap-1">
                      <a href={`mailto:${e.email}`} className="text-blue-accent hover:underline text-sm">{e.email}</a>
                      <span className="text-xs">{e.phone}</span>
                    </div>
                  </td>
                  <td className="py-4 text-text-secondary">{e.device}</td>
                  <td className="py-4 text-text-secondary">{e.issue}</td>
                  <td className="py-4 text-text-secondary">{e.date}</td>
                  <td className="py-4 text-right">
                    <Button variant="ghost" size="sm" asChild>
                      <Link href={`/admin/enquiries/${e.id}`}>
                        <Mail className="w-4 h-4" /> Reply
                      </Link>
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {enquiries.length === 0 && (
          <div className="text-center py-12 text-text-secondary">
            <AlertTriangle className="w-8 h-8 mx-auto mb-3 opacity-50" />
            <p>No enquiries found.</p>
          </div>
        )}
      </GlassCard>

      <div className="bg-navy-deep/5 rounded-2xl p-6 border border-border">
        <div className="flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
          <div>
            <p className="font-medium text-navy-deep">Frontend prototype notice</p>
            <p className="text-sm text-text-secondary">
              Enquiries shown are sample data for frontend development. Connect Supabase and implement server-side storage before production use.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
