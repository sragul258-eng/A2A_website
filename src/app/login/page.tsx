"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Mail, Lock, Laptop } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";

const demoCredentials = {
  email: "admin@a2alaptopshopp.com",
  // NOTE: This is clearly-labelled sample data for frontend development only.
  // Replace with real Supabase authentication before production.
  password: "admin123",
};

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email === demoCredentials.email && password === demoCredentials.password) {
      // Mock successful login
      if (typeof window !== "undefined") {
        localStorage.setItem("a2a_admin", "true");
        window.location.href = "/admin";
      }
    } else {
      setError("Invalid email or password.");
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-80px)] items-center justify-center bg-bg-soft px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-soft rounded-2xl p-8 md:p-12 border border-border w-full max-w-md shadow-xl"
      >
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-lg bg-navy-deep flex items-center justify-center text-white mx-auto mb-4">
            <Laptop className="w-6 h-6" />
          </div>
          <h2 className="font-heading font-bold text-navy-deep text-xl">
            Admin Login
          </h2>
          <p className="text-text-secondary text-sm mt-2">
            A2A Laptop Shopp administration
          </p>
        </div>

        {error && (
          <div className="mb-6 p-4 rounded-lg bg-red-50 border border-red-100 text-red-700 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-medium text-navy-deep">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="glass-soft rounded-lg pl-10 pr-4 py-3 border w-full text-navy-deep focus:border-blue-accent focus:outline-none transition-border"
                placeholder="admin@a2alaptopshopp.com"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="password" className="text-sm font-medium text-navy-deep">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="glass-soft rounded-lg pl-10 pr-4 py-3 border w-full text-navy-deep focus:border-blue-accent focus:outline-none transition-border"
                placeholder="••••••••"
              />
            </div>
          </div>

          <Button variant="solid" type="submit" className="w-full">
            Sign In
          </Button>

          <div className="mt-8 pt-6 border-t border-border/40 text-center text-xs text-text-secondary">
            <p>Demo credentials (frontend only):</p>
            <p className="text-navy-deep font-medium mt-1">
              {demoCredentials.email} / {demoCredentials.password}
            </p>
            <p className="text-xs text-text-secondary mt-2">
              Real authentication via Supabase must be implemented before
              production use.
            </p>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
