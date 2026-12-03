'use client';

import { useState } from "react";
import { ShieldCheck, Zap, ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Label from "@/components/ui/Label";

interface AdminLoginFormProps {
  isDevFallback?: boolean;
}

export default function AdminLoginForm({ isDevFallback = false }: AdminLoginFormProps) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const performLogin = async (pwd: string) => {
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: pwd }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data?.error || "Login failed");
        return;
      }
      window.location.reload();
    } catch {
      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await performLogin(password);
  };

  return (
    <div className="mx-auto w-full max-w-md space-y-5 rounded-3xl border border-slate-200 bg-white p-8 shadow-[0_16px_45px_rgba(0,51,102,0.08)]">
      <div className="space-y-2 text-center">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-trust-blue/10 text-xs font-semibold text-trust-blue">
          <ShieldCheck className="w-3.5 h-3.5 text-brand-gold" />
          Trustline Super Admin Backoffice
        </div>
        <h1 className="text-2xl font-display font-bold text-trust-blue">Backoffice Sign In</h1>
        <p className="text-xs text-slate-500">
          Authenticate to manage companies, platform users, blog articles, tickets, and leads.
        </p>
      </div>

      {isDevFallback && (
        <div className="rounded-2xl border border-brand-gold/30 bg-amber-50/70 p-4 space-y-2.5 text-xs">
          <div className="flex items-center justify-between">
            <span className="font-bold text-trust-blue flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-brand-gold fill-current" />
              Local Dev Backoffice Access
            </span>
            <span className="text-[10px] font-mono bg-white px-2 py-0.5 rounded border border-amber-200 text-slate-600">
              pw: demo123
            </span>
          </div>
          <p className="text-[11px] text-slate-600">
            <code className="bg-white px-1 py-0.5 rounded">ADMIN_PASSWORD</code> is not set in local env; dev password <code className="font-bold">demo123</code> is active.
          </p>
          <button
            type="button"
            disabled={loading}
            onClick={() => performLogin("demo123")}
            className="w-full py-2 px-3 rounded-xl bg-trust-blue text-white font-bold text-xs hover:bg-brand-gold hover:text-slate-900 transition-all inline-flex items-center justify-center gap-1.5 shadow-xs"
          >
            <span>Enter Super Admin Backoffice</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <Label htmlFor="admin-password" className="mb-2 text-xs font-semibold text-trust-blue">
            Administrator Password
          </Label>
          <Input
            id="admin-password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter admin password"
            autoComplete="current-password"
            disabled={loading}
          />
        </div>
        {error && (
          <p className="text-xs text-red-600 bg-red-50 border border-red-200 rounded-xl p-2.5" role="alert">
            {error}
          </p>
        )}
        <Button type="submit" variant="navy" className="w-full" disabled={loading}>
          {loading ? "Authenticating…" : "Sign In to Backoffice"}
        </Button>
      </form>
    </div>
  );
}
