"use client";

import { useState } from "react";
import Link from "next/link";
import {
  FileSearch,
  ShieldCheck,
  User,
  Lock,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";

const ROLES = [
  {
    role: "CITIZEN" as const,
    email: "citizen@shohojdocs.org",
    pass: "CitizenDemo26!",
    label: "Citizen",
  },
  {
    role: "ADMIN" as const,
    email: "admin@shohojdocs.org",
    pass: "ShohojAdmin26!",
    label: "Admin",
  },
];

export default function LoginPage() {
  const [selectedRole, setSelectedRole] = useState<"ADMIN" | "CITIZEN">(
    "CITIZEN",
  );
  const [email, setEmail] = useState(ROLES[0].email);
  const [password, setPassword] = useState(ROLES[0].pass);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const selectRole = (r: (typeof ROLES)[number]) => {
    setSelectedRole(r.role);
    setEmail(r.email);
    setPassword(r.pass);
    setError(null);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), password }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error ?? "Sign-in failed. Try again.");
        setSubmitting(false);
        return;
      }
      window.location.assign(data.role === "ADMIN" ? "/admin" : "/app");
    } catch {
      setError("Network error while signing in.");
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F7F8FA] p-5 sm:p-8">
      <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-7 shadow-xl shadow-slate-900/5 sm:p-8">
        <div className="mb-6 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-900"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Home
          </Link>
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#0F2A22] text-emerald-300">
              <FileSearch className="h-3.5 w-3.5 stroke-[2.5]" />
            </div>
            <span className="text-xs font-bold text-slate-900">ShohojDocs</span>
          </div>
        </div>

        <h1 className="text-xl font-bold tracking-tight text-slate-900">
          Sign in
        </h1>
        <p className="mt-1 text-xs text-slate-500">
          Credentials are pre-filled. Choose a role and click Sign In.
        </p>

        <div className="mt-4 grid grid-cols-2 gap-2 rounded-xl bg-slate-100 p-1">
          {ROLES.map((r) => {
            const active = selectedRole === r.role;
            return (
              <button
                key={r.role}
                type="button"
                onClick={() => selectRole(r)}
                className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold transition ${
                  active
                    ? "bg-white text-slate-900 shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {r.role === "ADMIN" ? (
                  <ShieldCheck className="h-3.5 w-3.5 text-[#0F3D2E]" />
                ) : (
                  <User className="h-3.5 w-3.5 text-[#0F3D2E]" />
                )}
                {r.label}
              </button>
            );
          })}
        </div>

        <form onSubmit={handleLogin} className="mt-5 space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-700">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0F3D2E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0F3D2E]/10"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-700">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0F3D2E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0F3D2E]/10"
            />
          </div>

          {error && (
            <p className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-700">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0F3D2E] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#14523E] disabled:opacity-60"
          >
            <Lock className="h-4 w-4 text-emerald-300" />
            {submitting ? "Signing in..." : `Sign In as ${selectedRole}`}
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
