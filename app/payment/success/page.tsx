import React from "react";
import Link from "next/link";
import {
  CheckCircle2,
  ArrowRight,
  Receipt,
  ShieldCheck,
  Package,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export default async function SuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const sessionId = typeof params.session_id === "string" ? params.session_id : null;

  return (
    <main className="relative flex min-h-[calc(100vh-5rem)] items-center justify-center bg-background px-4 py-16 text-foreground">
      <div className="relative w-full max-w-xl">
        {/* Wrapper Card */}
        <div className="overflow-hidden rounded-[28px] border border-border bg-card shadow-xl">
          {/* Top Accent Bar */}
          <div className="h-1.5 w-full bg-lime" />

          <div className="space-y-8 p-8 text-center sm:p-12">
            {/* Success Icon Badge */}
            <div className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-lime">
              <CheckCircle2 className="h-10 w-10 text-forest" strokeWidth={1.7} />
            </div>

            <div className="space-y-3">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-linen px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-forest">
                <Sparkles className="h-3 w-3" />
                Verified settlement
              </div>
              <h1 className="text-3xl leading-[1.05] text-foreground sm:text-4xl">
                Payment successful
              </h1>
              <p className="mx-auto max-w-md text-sm leading-relaxed text-muted-foreground">
                Your transaction has been securely processed via Stripe. Your equipment
                rental reservation is now active and queued for dispatch.
              </p>
            </div>

            {/* Payment Details Box */}
            <div className="space-y-4 rounded-[10px] bg-fog p-5 text-left">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <div className="flex items-center gap-2.5">
                  <Receipt className="h-4 w-4 text-foreground" />
                  <span className="text-xs font-bold uppercase tracking-wider text-foreground">
                    Payment details
                  </span>
                </div>
                <span className="rounded-full bg-lime px-2.5 py-0.5 text-[10px] font-bold text-forest">
                  Paid &amp; settled
                </span>
              </div>

              <div className="space-y-1">
                <span className="block text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                  Checkout session ID
                </span>
                <p className="break-all rounded-lg border border-border bg-card p-2.5 text-[11px] text-muted-foreground">
                  {sessionId || "Session information unavailable"}
                </p>
              </div>
            </div>

            {/* Security Guarantee Note */}
            <div className="flex items-start gap-3 rounded-[10px] border border-border bg-card p-4 text-left">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-forest dark:text-lime" />
              <p className="text-xs leading-relaxed text-muted-foreground">
                All transaction receipts and deposit protection certificates are logged in
                your customer portal.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2">
              <Button asChild className="flex h-12 items-center justify-center gap-2 text-sm font-semibold">
                <Link href="/customer-cart">
                  <Package className="h-4 w-4" /> View my orders <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </Button>

              <Button
                asChild
                variant="outline"
                className="flex h-12 items-center justify-center text-sm font-medium"
              >
                <Link href="/">Back to home</Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Footer Note */}
        <p className="mt-6 text-center text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
          Velocity Operations · Rental marketplace · Est. 2026
        </p>
      </div>
    </main>
  );
}
