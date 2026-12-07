"use client";

import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import {
  Laptop,
  LogOut,
  Mail,
  Users,
  FileText,
  Settings,
  LayoutDashboard,
  Image as ImageIcon,
  Menu,
  X,
  ExternalLink,
} from "lucide-react";
import { cn } from "@/lib/utils";

const adminItems = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/appointments", label: "Appointments", icon: FileText },
  { href: "/admin/enquiries", label: "Customer Enquiries", icon: Mail },
  { href: "/admin/gallery", label: "Gallery", icon: ImageIcon },
  { href: "/admin/reviews", label: "Reviews", icon: Users },
  { href: "/admin/settings", label: "Business Settings", icon: Settings },
];

function subscribeStorage(callback: () => void) {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

function getAdminSnapshot(): boolean | null {
  return localStorage.getItem("a2a_admin") === "true";
}

function getServerAdminSnapshot(): boolean | null {
  return null;
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const isAuthenticated = useSyncExternalStore(
    subscribeStorage,
    getAdminSnapshot,
    getServerAdminSnapshot
  );

  const isLoginRoute = pathname === "/admin/login";

  useEffect(() => {
    if (isAuthenticated === false && !isLoginRoute) {
      router.replace("/admin/login");
    }
  }, [router, isAuthenticated, isLoginRoute]);

  const handleLogout = () => {
    localStorage.removeItem("a2a_admin");
    router.replace("/admin/login");
  };

  if (isLoginRoute) {
    return <>{children}</>;
  }

  if (isAuthenticated !== true) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-bg-soft p-6">
        <div className="glass rounded-[24px] p-8 text-center max-w-sm w-full">
          <div className="w-12 h-12 rounded-[14px] bg-navy-deep text-white flex items-center justify-center mx-auto mb-4">
            <Laptop className="w-6 h-6" />
          </div>
          <p className="font-heading font-semibold text-navy-deep">
            Verifying Admin Access...
          </p>
          <p className="text-xs text-text-secondary mt-1">
            Redirecting to sign in if required.
          </p>
        </div>
      </div>
    );
  }

  const currentLabel =
    adminItems.find((i) => i.href === pathname)?.label || "Admin";

  return (
    <div className="min-h-screen bg-bg-soft flex">
      {/* Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-64 bg-white/95 backdrop-blur-xl border-r border-border flex flex-col transition-transform duration-300 lg:translate-x-0",
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex items-center justify-between h-16 px-5 border-b border-border shrink-0">
          <Link
            href="/admin"
            className="font-heading font-bold text-navy-deep text-lg flex items-center gap-2.5"
          >
            <div className="w-8 h-8 rounded-[10px] bg-navy-deep text-white flex items-center justify-center">
              <Laptop className="w-4 h-4" />
            </div>
            <span>A2A Admin</span>
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="p-2 rounded-[10px] text-text-secondary hover:text-navy-deep lg:hidden"
            aria-label="Close sidebar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-1.5 overflow-y-auto">
          {adminItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-[14px] text-sm font-medium transition-all",
                  isActive
                    ? "bg-navy-deep text-white shadow-soft"
                    : "text-text-secondary hover:bg-pale-blue/60 hover:text-navy-deep"
                )}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-border space-y-2 shrink-0">
          <Link
            href="/"
            className="flex items-center gap-2.5 px-4 py-2.5 rounded-[14px] text-xs font-medium text-text-secondary hover:bg-bg-soft hover:text-navy-deep transition-colors"
          >
            <ExternalLink className="w-4 h-4" />
            View Public Website
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-2.5 px-4 py-2.5 rounded-[14px] text-sm font-medium text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-navy-deep/30 backdrop-blur-xs lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 lg:pl-64">
        <header className="sticky top-0 z-30 h-16 glass-soft border-b border-border px-4 sm:px-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-[10px] text-text-secondary hover:text-navy-deep hover:bg-pale-blue/60"
              aria-label="Open sidebar"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="font-heading font-semibold text-navy-deep text-lg">
              {currentLabel}
            </h1>
          </div>
          <span className="text-xs font-medium px-3 py-1 rounded-full bg-pale-blue text-navy-primary">
            Prototype Mode
          </span>
        </header>

        <main className="flex-1 p-4 sm:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
