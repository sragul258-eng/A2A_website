import Link from "next/link";
import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import {
  Mail,
  Clock,
  CheckCircle2,
  Wrench,
  ArrowRight,
  AlertTriangle,
} from "lucide-react";

// NOTE: Sample data for frontend development only. Replace with real Supabase data before production.
const stats = [
  { label: "New Enquiries", value: "12", icon: Mail, accent: "bg-blue-accent/15 text-blue-accent" },
  { label: "Pending Appointments", value: "5", icon: Clock, accent: "bg-amber-100 text-amber-700" },
  { label: "In Progress", value: "4", icon: Wrench, accent: "bg-pale-blue text-navy-deep" },
  { label: "Completed Repairs", value: "24", icon: CheckCircle2, accent: "bg-emerald-100 text-emerald-700" },
];

const recentEnquiries = [
  { id: 1, name: "Sample Customer #1", device: "MacBook Pro 14", issue: "Screen replacement", status: "New", time: "2h ago" },
  { id: 2, name: "Sample Customer #2", device: "Dell XPS 13", issue: "Overheating service", status: "Pending", time: "5h ago" },
  { id: 3, name: "Sample Customer #3", device: "Lenovo ThinkPad", issue: "NVMe SSD upgrade", status: "In Progress", time: "1d ago" },
];

const statusColors: Record<string, string> = {
  New: "bg-blue-accent/10 text-blue-accent border-blue-accent/20",
  Pending: "bg-amber-100 text-amber-800 border-amber-200",
  Confirmed: "bg-pale-blue text-navy-primary border-blue-accent/25",
  "In Progress": "bg-indigo-100 text-indigo-800 border-indigo-200",
  "Ready for Collection": "bg-emerald-100 text-emerald-800 border-emerald-200",
  Completed: "bg-emerald-100 text-emerald-800 border-emerald-200",
};

export default function AdminDashboard() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-heading font-bold text-navy-deep text-2xl">
            Service Centre Overview
          </h2>
          <p className="text-sm text-text-secondary">
            Track enquiries, appointments, and repair progress.
          </p>
        </div>
        <Button variant="solid" size="md" asChild>
          <Link href="/admin/appointments">
            Manage Appointments
            <ArrowRight className="w-4 h-4" />
          </Link>
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <GlassCard key={stat.label} variant="strong" className="p-6">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-medium text-text-secondary mb-1">
                    {stat.label}
                  </p>
                  <p className="text-2xl font-heading font-bold text-navy-deep">
                    {stat.value}
                  </p>
                </div>
                <div
                  className={`w-11 h-11 rounded-[14px] flex items-center justify-center shrink-0 ${stat.accent}`}
                >
                  <Icon className="w-5 h-5" />
                </div>
              </div>
            </GlassCard>
          );
        })}
      </div>

      {/* Recent Enquiries Table */}
      <GlassCard variant="strong" className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-heading font-semibold text-navy-deep text-lg">
            Recent Customer Enquiries
          </h3>
          <Link
            href="/admin/enquiries"
            className="text-sm font-medium text-blue-accent hover:underline"
          >
            View all
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm border-collapse min-w-[540px]">
            <thead>
              <tr className="border-b border-border text-text-secondary">
                <th className="pb-3 font-medium">Customer</th>
                <th className="pb-3 font-medium">Device</th>
                <th className="pb-3 font-medium">Issue</th>
                <th className="pb-3 font-medium">Status</th>
                <th className="pb-3 font-medium text-right">Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/70">
              {recentEnquiries.map((item) => (
                <tr
                  key={item.id}
                  className="hover:bg-pale-blue/35 transition-colors"
                >
                  <td className="py-4 font-medium text-navy-deep">
                    {item.name}
                  </td>
                  <td className="py-4 text-text-secondary">{item.device}</td>
                  <td className="py-4 text-text-secondary">{item.issue}</td>
                  <td className="py-4">
                    <span
                      className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${
                        statusColors[item.status] || "bg-bg-soft text-navy-deep"
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>
                  <td className="py-4 text-right text-text-secondary">
                    {item.time}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>

      <div className="glass-soft rounded-[20px] p-5 flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
        <p className="text-sm text-text-secondary">
          Sample dashboard data is shown for frontend development. Connect a
          production database and authentication provider before going live.
        </p>
      </div>
    </div>
  );
}
