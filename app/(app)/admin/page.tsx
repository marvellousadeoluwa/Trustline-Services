import {
  hasAdminSession,
  isAdminAuthConfigured,
  isUsingDevFallbackPassword,
} from "@/lib/auth";
import { getSupabaseAdmin } from "@/lib/supabase/server";
import AdminLoginForm from "@/components/admin/AdminLoginForm";
import BackofficeShell from "@/components/admin/BackofficeShell";
import { WaitlistEntry } from "@/components/admin/AdminDashboard";
import Container from "@/components/ui/Container";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  if (!isAdminAuthConfigured()) {
    return (
      <main className="min-h-screen bg-accent-sky/30 py-16">
        <Container size="md">
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-6 text-center text-trust-blue">
            <p className="font-medium">Admin login is not configured.</p>
            <p className="mt-2 text-sm text-trust-blue/80">
              Set <code className="rounded bg-white px-1 py-0.5">ADMIN_PASSWORD</code> in your environment to enable the admin dashboard.
            </p>
          </div>
        </Container>
      </main>
    );
  }

  const authenticated = await hasAdminSession();
  if (!authenticated) {
    return (
      <main className="py-12 flex items-center justify-center">
        <Container size="sm">
          <AdminLoginForm isDevFallback={isUsingDevFallbackPassword()} />
        </Container>
      </main>
    );
  }

  let signups: WaitlistEntry[] = [];
  try {
    const { data, error } = await getSupabaseAdmin()
      .from("waitlist_signups")
      .select("id, email, created_at")
      .order("created_at", { ascending: false });

    if (!error && Array.isArray(data)) {
      signups = data as WaitlistEntry[];
    }
  } catch {
    // Graceful fallback if Supabase is unreachable in local/sandbox environments
    signups = [];
  }

  return <BackofficeShell initialWaitlist={signups} />;
}
