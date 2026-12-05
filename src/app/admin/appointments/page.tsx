"use client";

import Link from "next/link";
import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { Search, Filter, Plus, Edit, Phone, Mail, Clock } from "lucide-react";

// Sample data for frontend development only. Replace with real Supabase data before production.
const statuses = [
  "New",
  "Pending",
  "Confirmed",
  "In Progress",
  "Ready for Collection",
  "Completed",
  "Cancelled",
];

const appointments = [
  { id: 1, customer: "Sample Customer", device: "MacBook Pro 14 M2", service: "Screen replacement", status: "New", date: "Today", time: "10:00 AM" },
  { id: 2, customer: "Sample Customer", device: "Dell XPS 13", service: "Overheating service", status: "Pending", date: "Tomorrow", time: "02:00 PM" },
  { id: 3, customer: "Sample Customer", device: "Lenovo ThinkPad", service: "SSD upgrade", status: "Confirmed", date: "Today", time: "11:00 AM" },
];

const statusColors: Record<string, string> = {
  New: "bg-blue-accent/10 text-blue-accent border-blue-accent/20",
  Pending: "bg-amber-100 text-amber-700 border-amber-100",
  Confirmed: "bg-blue-100 text-blue-700 border-blue-100",
  "In Progress": "bg-indigo-100 text-indigo-700 border-indigo-100",
  "Ready for Collection": "bg-emerald-100 text-emerald-700 border-emerald-100",
  Completed: "bg-emerald-100 text-emerald-700 border-emerald-100",
  Cancelled: "bg-red-100 text-red-700 border-red-100",
};

export default function AppointmentsPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading font-bold text-navy-deep text-2xl">Appointments</h1>
          <p className="text-text-secondary">Manage service centre appointments.</p>
        </div>
        <Button variant="solid" asChild>
          <Link href="/admin/appointments/new"><Plus className="w-4 h-4 mr-2" />New Appointment</Link>
        </Button>
      </div>

      <GlassCard variant="soft" className="p-6">
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="relative w-full md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
            <input
              type="text"
              placeholder="Search customer, device, or service..."
              className="glass-soft rounded-lg pl-10 pr-4 py-3 border w-full text-sm text-navy-deep focus:border-blue-accent focus:outline-none"
            />
          </div>
          <div className="relative w-full md:w-64 flex-shrink-0">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
            <select className="glass-soft rounded-lg pl-10 pr-4 py-3 border w-full text-sm text-navy-deep focus:border-blue-accent focus:outline-none appearance-none">
              <option>All statuses</option>
              {statuses.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="border-b border-border text-text-secondary">
                <th className="pb-4 font-medium">Customer</th>
                <th className="pb-4 font-medium">Device</th>
                <th className="pb-4 font-medium">Service</th>
                <th className="pb-4 font-medium">Status</th>
                <th className="pb-4 font-medium">Date & Time</th>
                <th className="pb-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {appointments.map((appt) => (
                <tr key={appt.id} className="hover:bg-bg-soft transition-colors">
                  <td className="py-4 font-medium text-navy-deep">{appt.customer}</td>
                  <td className="py-4 text-text-secondary">{appt.device}</td>
                  <td className="py-4 text-text-secondary">{appt.service}</td>
                  <td className="py-4">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium border ${statusColors[appt.status]}`}>
                      {appt.status}
                    </span>
                  </td>
                  <td className="py-4 text-text-secondary">
                    {appt.date} <br />
                    <span className="text-xs">{appt.time}</span>
                  </td>
                  <td className="py-4 text-right">
                    <Button variant="ghost" size="sm" asChild>
                      <Link href={`/admin/appointments/${appt.id}`}>
                        <Edit className="w-4 h-4" /> View
                      </Link>
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {appointments.length === 0 && (
          <div className="text-center py-12 text-text-secondary">
            <Clock className="w-8 h-8 mx-auto mb-3 opacity-50" />
            <p>No appointments found.</p>
          </div>
        )}
      </GlassCard>
    </div>
  );
}
