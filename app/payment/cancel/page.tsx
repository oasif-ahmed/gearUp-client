import React from "react";
import Link from "next/link";
import {
  XCircle,
  ArrowLeft,
  ShoppingCart,
  ShieldAlert,
  RefreshCcw,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export default function CancelURL() {
  return (
    <main className="relative flex min-h-[calc(100vh-5rem)] items-center justify-center bg-background px-4 py-16 text-foreground">
      <div className="relative w-full max-w-xl">
        {/* Wrapper Card */}
        <div className="overflow-hidden rounded-[28px] border border-border bg-card shadow-xl">
          {/* Top Accent Bar */}
          <div className="h-1.5 w-full bg-lime" />

          <div className="space-y-8 p-8 text-center sm:p-12">
            {/* Cancel Icon Badge */}
            <div className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-destructive/10">
              <XCircle className="h-10 w-10 text-destructive" strokeWidth={1.7} />
            </div>

            <div className="space-y-3">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-destructive/20 bg-destructive/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-destructive">
                <Sparkles className="h-3 w-3" />
                Transaction aborted
              </div>
              <h1 className="text-3xl leading-[1.05] text-foreground sm:text-4xl">
                Payment cancelled
              </h1>
              <p className="mx-auto max-w-md text-sm leading-relaxed text-muted-foreground">
                Your payment process was cancelled before completion. No worries — your
                rental order details are preserved, and you can retry settlement whenever
                you are ready.
              </p>
            </div>

            {/* Information Box */}
            <div className="space-y-4 rounded-[10px] bg-fog p-5 text-left">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <div className="flex items-center gap-2.5">
                  <ShoppingCart className="h-4 w-4 text-foreground" />
                  <span className="text-xs font-bold uppercase tracking-wider text-foreground">
                    Rental order status
                  </span>
                </div>
                <span className="rounded-full bg-destructive/10 px-2.5 py-0.5 text-[10px] font-bold text-destructive">
                  Pending payment
                </span>
              </div>

              <div className="space-y-1">
                <p className="text-xs leading-relaxed text-muted-foreground">
                  You can return to your dashboard, review your active order cart, and
                  securely re-initiate checkout.
                </p>
              </div>
            </div>

            {/* Notice */}
            <div className="flex items-start gap-3 rounded-[10px] border border-border bg-card p-4 text-left">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-forest dark:text-lime" />
              <p className="text-xs leading-relaxed text-muted-foreground">
                No charges were captured during this checkout session. Verify your billing
                method before attempting another reservation.
              </p>
            </div>

            {/* Actions */}
            <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2">
              <Button asChild className="flex h-12 items-center justify-center gap-2 text-sm font-semibold">
                <Link href="/customer-cart">
                  <RefreshCcw className="h-4 w-4" /> Return to my orders
                </Link>
              </Button>

              <Button
                asChild
                variant="outline"
                className="flex h-12 items-center justify-center gap-2 text-sm font-medium"
              >
                <Link href="/">
                  <ArrowLeft className="h-4 w-4" /> Back to home
                </Link>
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
