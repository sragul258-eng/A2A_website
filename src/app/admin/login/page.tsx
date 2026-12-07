"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Mail, Lock, Laptop, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

const demoCredentials = {
  email: "admin@a2alaptopshopp.com",
  // NOTE: Sample credentials for frontend development only.
  // Replace with real Supabase authentication before production.
  password: "admin123",
};

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      email.trim() === demoCredentials.email &&
      password === demoCredentials.password
    ) {
      localStorage.setItem("a2a_admin", "true");
      router.replace("/admin");
    } else {
      setError("Invalid email or password.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-navy-deep via-navy-primary to-navy-secondary p-4 sm:p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass rounded-[28px] p-7 sm:p-10 w-full max-w-md shadow-navy"
      >
        <div className="text-center mb-7">
          <div className="w-12 h-12 rounded-[14px] bg-navy-deep flex items-center justify-center text-white mx-auto mb-4 shadow-soft">
            <Laptop className="w-6 h-6" />
          </div>
          <h1 className="font-heading font-bold text-navy-deep text-2xl">
            Admin Sign In
          </h1>
          <p className="text-text-secondary text-sm mt-1">
            A2A Laptop Shopp administration
          </p>
        </div>

        {error && (
          <div className="mb-5 p-3.5 rounded-[14px] bg-red-50 border border-red-200 text-red-700 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="admin-email"
              className="block text-sm font-medium text-navy-deep mb-1.5"
            >
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
              <input
                id="admin-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full rounded-[14px] border border-border bg-white/90 pl-10 pr-4 py-3 text-sm text-navy-deep focus:border-blue-accent focus:outline-none"
                placeholder="admin@a2alaptopshopp.com"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="block text-sm font-medium text-navy-deep mb-1.5"
            >
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
              <input
                id="admin-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full rounded-[14px] border border-border bg-white/90 pl-10 pr-4 py-3 text-sm text-navy-deep focus:border-blue-accent focus:outline-none"
                placeholder="••••••••"
              />
            </div>
          </div>

          <Button variant="solid" size="lg" type="submit" className="w-full">
            Sign In
          </Button>
        </form>

        <div className="mt-6 pt-5 border-t border-border text-center text-xs text-text-secondary space-y-2">
          <p>Demo credentials (frontend prototype only):</p>
          <p className="text-navy-deep font-medium">
            {demoCredentials.email} / {demoCredentials.password}
          </p>
          <div className="pt-2">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-blue-accent hover:underline font-medium"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Return to Website
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
