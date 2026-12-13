import Link from "next/link";
import { ShieldAlert, ArrowLeft, Home } from "lucide-react";

export default function ForbiddenPage() {
  return (
    <main className="flex min-h-[80vh] items-center justify-center bg-background px-6">
      <div className="w-full max-w-xl text-center">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-destructive/10">
          <ShieldAlert className="h-10 w-10 text-destructive" />
        </div>

        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-destructive">
          Access denied
        </p>

        <h1 className="mt-4 text-4xl leading-[1.02] text-foreground">403 — Forbidden</h1>

        <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
          You don&apos;t have permission to access this dashboard. Please make sure
          you&apos;re using an account with the correct role.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90"
          >
            <Home size={18} />
            Back to home
          </Link>

          <Link
            href="/login"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-medium text-foreground transition hover:bg-fog"
          >
            <ArrowLeft size={18} />
            Login with another account
          </Link>
        </div>
      </div>
    </main>
  );
}
