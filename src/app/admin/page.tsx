import Link from "next/link";
import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { Mail, Clock, AlertCircle, CheckCircle, DollarSign } from "lucide-react";

function DynamicIcon({
  component: Icon,
  className,
}: {
  component: React.ComponentType<{ className?: string }>;
  className?: string;
}) {
  return <Icon className={className} />;
}

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Mail,
  Clock,
  AlertCircle,
  CheckCircle,
  DollarSign,
};

// NOTE: Sample data for frontend development only. Replace with real Supabase data before production.
const stats = [
  { label: "New Enquiries", value: "12", icon: "Mail", color: "text-blue-accent" },
  { label: "Pending Appointments", value: "5", icon: "Clock", color: "text-amber-accent" },
  { label: "Completed Repairs", value: "24", icon: "CheckCircle", color: "text-emerald-accent" },
  { label: "Estimated Revenue", value: "$0.00", icon: "DollarSign", color: "text-navy-deep" },
];

const recentEnquiries = [
  { name: "Sample Customer", device: "MacBook Pro", issue: "Screen replacement", status: "New", time: "2h ago" },
  { name: "Sample Customer", device: "Dell XPS", issue: "Overheating", status: "Pending", time: "5h ago" },
  { name: "Sample Customer", device: "Lenovo ThinkPad", issue: "SSD upgrade", status: "New", time: "1d ago" },
];

const statusColors: Record<string, string> = {
  New: "bg-blue-accent/10 text-blue-accent",
  Pending: "bg-amber-100 text-amber-700",
  Confirmed: "bg-blue-100 text-blue-700",
  "In Progress": "bg-indigo-100 text-indigo-700",
  "Ready for Collection": "bg-emerald-100 text-emerald-700",
  Completed: "bg-emerald-100 text-emerald-700",
  Cancelled: "bg-red-100 text-red-700",
};

export default function AdminDashboard() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="font-heading font-bold text-navy-deep text-2xl">Dashboard</h1>
          <p className="text-text-secondary">Overview of your service centre activity.</p>
        </div>
        <Button variant="solid" asChild>
          <Link href="/admin/appointments">Manage Appointments</Link>
        </Button>
      </div>

      {/* Stats cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <GlassCard key={stat.label} variant="soft" className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-text-secondary">{stat.label}</p>
                <p className="text-2xl font-heading font-bold text-navy-deep">{stat.value}</p>
              </div>
              <div className="w-10 h-10 rounded-lg bg-blue-accent/5 flex items-center justify-center">
                <DynamicIcon component={iconMap[stat.icon]} className={`w-5 h-5 ${stat.color}`} />
              </div>
            </div>
          </GlassCard>
        ))}
      </div>

      {/* Recent enquiries */}
      <GlassCard variant="soft" className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-heading font-semibold text-navy-deep text-lg">Recent Customer Enquiries</h2>
          <Link href="/admin/enquiries" className="text-sm font-medium text-blue-accent hover:underline">
            View all
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="border-b border-border text-text-secondary">
                <th className="pb-3 font-medium">Customer</th>
                <th className="pb-3 font-medium">Device</th>
                <th className="pb-3 font-medium">Issue</th>
                <th className="pb-3 font-medium">Status</th>
                <th className="pb-3 font-medium">Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {recentEnquiries.map((item) => (
                <tr key={item.name} className="hover:bg-bg-soft transition-colors">
                  <td className="py-4 font-medium text-navy-deep">{item.name}</td>
                  <td className="py-4 text-text-secondary">{item.device}</td>
                  <td className="py-4 text-text-secondary">{item.issue}</td>
                  <td className="py-4">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${statusColors[item.status]}`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="py-4 text-text-secondary">{item.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {recentEnquiries.length === 0 && (
          <p className="text-text-secondary text-center py-8">No enquiries yet.</p>
        )}
      </GlassCard>

      <div className="grid md:grid-cols-2 gap-8">
        <GlassCard variant="soft" className="p-6">
          <h2 className="font-heading font-semibold text-navy-deep text-lg mb-6">Quick Actions</h2>
          <div className="space-y-3">
            <Button variant="outline" className="w-full text-left justify-start" asChild>
              <Link href="/admin/appointments">View Appointments</Link>
            </Button>
            <Button variant="outline" className="w-full text-left justify-start" asChild>
              <Link href="/admin/enquiries">Review Enquiries</Link>
            </Button>
            <Button variant="outline" className="w-full text-left justify-start" asChild>
              <Link href="/admin/gallery">Manage Gallery</Link>
            </Button>
            <Button variant="outline" className="w-full text-left justify-start" asChild>
              <Link href="/admin/reviews">Manage Reviews</Link>
            </Button>
          </div>
        </GlassCard>

        <GlassCard variant="soft" className="p-6">
          <h2 className="font-heading font-semibold text-navy-deep text-lg mb-6">Important Notes</h2>
          <ul className="space-y-4 text-sm text-text-secondary">
            <li className="flex gap-3">
              <AlertCircle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
              <span>This is a frontend prototype. Connect Supabase for real data.</span>
            </li>
            <li className="flex gap-3">
              <AlertCircle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
              <span>Never expose secret keys in client-side code.</span>
            </li>
            <li className="flex gap-3">
              <AlertCircle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
              <span>Implement server-side authorization before production.</span>
            </li>
          </ul>
        </GlassCard>
      </div>
    </div>
  );
}
