"use client";

import { useState } from "react";
import { Search, Filter } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";

const statuses = [
  "All statuses",
  "New",
  "Pending",
  "Confirmed",
  "In Progress",
  "Ready for Collection",
  "Completed",
  "Cancelled",
];

const initialAppointments = [
  { id: 1, customer: "Sample Customer #1", device: "MacBook Pro 14 M2", service: "Screen replacement", status: "New", date: "Today", time: "10:00 AM" },
  { id: 2, customer: "Sample Customer #2", device: "Dell XPS 13", service: "Overheating service", status: "Pending", date: "Tomorrow", time: "02:00 PM" },
  { id: 3, customer: "Sample Customer #3", device: "Lenovo ThinkPad", service: "NVMe SSD upgrade", status: "Confirmed", date: "Today", time: "11:00 AM" },
];

const statusColors: Record<string, string> = {
  New: "bg-blue-accent/10 text-blue-accent border-blue-accent/20",
  Pending: "bg-amber-100 text-amber-800 border-amber-200",
  Confirmed: "bg-pale-blue text-navy-primary border-blue-accent/25",
  "In Progress": "bg-indigo-100 text-indigo-800 border-indigo-200",
  "Ready for Collection": "bg-emerald-100 text-emerald-800 border-emerald-200",
  Completed: "bg-emerald-100 text-emerald-800 border-emerald-200",
  Cancelled: "bg-red-100 text-red-800 border-red-200",
};

export default function AppointmentsPage() {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All statuses");

  const filtered = initialAppointments.filter((a) => {
    const matchesStatus =
      statusFilter === "All statuses" || a.status === statusFilter;
    const matchesQuery =
      !query.trim() ||
      a.customer.toLowerCase().includes(query.toLowerCase()) ||
      a.device.toLowerCase().includes(query.toLowerCase()) ||
      a.service.toLowerCase().includes(query.toLowerCase());
    return matchesStatus && matchesQuery;
  });

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-heading font-bold text-navy-deep text-2xl">
          Appointments
        </h2>
        <p className="text-sm text-text-secondary">
          Manage and filter service centre appointments.
        </p>
      </div>

      <GlassCard variant="strong" className="p-6">
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search customer, device, or service..."
              className="w-full rounded-[14px] border border-border bg-white/90 pl-10 pr-4 py-2.5 text-sm text-navy-deep focus:border-blue-accent focus:outline-none"
            />
          </div>
          <div className="relative sm:w-56">
            <Filter className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full rounded-[14px] border border-border bg-white/90 pl-10 pr-4 py-2.5 text-sm text-navy-deep focus:border-blue-accent focus:outline-none"
            >
              {statuses.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm border-collapse min-w-[580px]">
            <thead>
              <tr className="border-b border-border text-text-secondary">
                <th className="pb-3 font-medium">Customer</th>
                <th className="pb-3 font-medium">Device</th>
                <th className="pb-3 font-medium">Service</th>
                <th className="pb-3 font-medium">Status</th>
                <th className="pb-3 font-medium text-right">Date &amp; Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/70">
              {filtered.map((appt) => (
                <tr
                  key={appt.id}
                  className="hover:bg-pale-blue/35 transition-colors"
                >
                  <td className="py-4 font-medium text-navy-deep">
                    {appt.customer}
                  </td>
                  <td className="py-4 text-text-secondary">{appt.device}</td>
                  <td className="py-4 text-text-secondary">{appt.service}</td>
                  <td className="py-4">
                    <span
                      className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${
                        statusColors[appt.status] || ""
                      }`}
                    >
                      {appt.status}
                    </span>
                  </td>
                  <td className="py-4 text-right text-text-secondary">
                    <span className="block text-navy-deep font-medium">
                      {appt.date}
                    </span>
                    <span className="text-xs">{appt.time}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <p className="text-center py-8 text-sm text-text-secondary">
              No appointments match your filter.
            </p>
          )}
        </div>
      </GlassCard>
    </div>
  );
}
