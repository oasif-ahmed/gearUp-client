'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  CircleDollarSign,
  Clock3,
  MapPin,
  PackageCheck,
  RotateCcw,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import SourceStack from '@/components/landing/SourceStack';

type OrderStatus = 'PLACED' | 'CONFIRMED' | 'PAID' | 'PICKED_UP' | 'RETURNED';

const STEPS: { key: OrderStatus; label: string; note: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { key: 'PLACED', label: 'Placed', note: 'Order request sent', icon: Clock3 },
  { key: 'CONFIRMED', label: 'Confirmed', note: 'Provider accepted', icon: CheckCircle2 },
  { key: 'PAID', label: 'Paid', note: 'Payment secured', icon: CircleDollarSign },
  { key: 'PICKED_UP', label: 'Picked up', note: 'Gear in your hands', icon: Truck },
  { key: 'RETURNED', label: 'Returned', note: 'Rental completed', icon: PackageCheck },
];

const STATUS_META: Record<OrderStatus, { badge: string; tint: string; bar: string; message: string }> = {
  PLACED: {
    badge: 'bg-[#f3efe6] text-[#6b5a2a] border-[#e6dcc2]',
    tint: 'text-[#6b5a2a]',
    bar: 'bg-[#d6c68f]',
    message: 'Your rental request has been placed and is waiting for provider confirmation.',
  },
  CONFIRMED: {
    badge: 'bg-[var(--linen)] text-[var(--forest)] border-[color:color-mix(in_srgb,var(--forest)_18%,transparent)]',
    tint: 'text-[var(--forest)]',
    bar: 'bg-[var(--lime)]',
    message: 'Good news — the provider confirmed your gear is reserved for these dates.',
  },
  PAID: {
    badge: 'bg-[#eef7ea] text-[#2f5a1a] border-[#d6e8cb]',
    tint: 'text-[#2f5a1a]',
    bar: 'bg-[#8fc76a]',
    message: 'Payment received. Your invoice is settled and the pickup is ready to schedule.',
  },
  PICKED_UP: {
    badge: 'bg-[#eef4fb] text-[#2f5575] border-[#d7e5f2]',
    tint: 'text-[#2f5575]',
    bar: 'bg-[#8fb6dd]',
    message: 'Gear picked up. Enjoy the shoot — return is due on the scheduled end date.',
  },
  RETURNED: {
    badge: 'bg-[var(--fog)] text-[#3f4a3a] border-border',
    tint: 'text-[var(--forest)]',
    bar: 'bg-[var(--forest)]',
    message: 'Returned and closed out. Deposit released and the rental is complete.',
  },
};

const money = (n: number) => `$${n.toFixed(2)}`;

export default function Hero19Rental() {
  const [stepIndex, setStepIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (paused || reduced) return;
    const id = window.setInterval(() => {
      setStepIndex((i) => (i + 1) % STEPS.length);
    }, 2200);
    return () => window.clearInterval(id);
  }, [paused, reduced]);

  const status = STEPS[stepIndex].key;
  const meta = STATUS_META[status];
  const progress = ((stepIndex + 1) / STEPS.length) * 100;

  const totals = useMemo(() => {
    const days = 3;
    const daily = 85;
    const subtotal = days * daily;
    const deposit = 120;
    const service = 12;
    const total = subtotal + deposit + service;
    return { days, daily, subtotal, deposit, service, total };
  }, []);

  return (
    <section className="bg-[var(--background)] overflow-hidden">
      <div className="mx-auto grid max-w-[1200px] items-center gap-12 px-6 pb-20 pt-14 sm:px-8 lg:grid-cols-[1fr_1fr] lg:gap-16 lg:pb-28 lg:pt-20">
        {/* Left: serif billing/rental hero */}
        <div className="max-w-xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
            The GearUp rental kit
          </p>

          <h1 className="mt-6 max-w-3xl text-4xl leading-[0.98] text-foreground sm:text-6xl">
            Build the right kit.
            <br />
            <span className="text-foreground/55">Rent it by the day.</span>
          </h1>

          <p className="mt-7 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
            Pick your setup, explore the equipment you need, and rent verified gear from
            trusted providers. Enjoy transparent pricing, real-time availability, and
            convenient doorstep delivery.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="/gear-items"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-forest px-7 text-sm font-semibold text-white transition-all duration-300 hover:bg-forest/90 hover:shadow-lg active:scale-[0.97]"
            >
              Browse gear
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/register"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-forest/30 bg-transparent px-7 text-sm font-semibold text-forest transition-all duration-300 hover:border-forest hover:bg-linen active:scale-[0.97]"
            >
              List your gear
            </Link>
          </div>

          <div className="mt-10">
            <SourceStack
              label="Top Brands"
              newTab={false}
              surfaceColor="#f2f4ec"
              color="var(--forest)"
              width={360}
              sources={[
                {
                  publisher: "Nike",
                  title: "Performance & Training Gear",
                  href: "/gear-items?search=nike",
                  excerpt:
                    "Verified athletic, training, and recovery equipment ready for studio or field rental.",
                  color: "#141615",
                  icon: (
                    <svg viewBox="0 0 64 24" className="h-3.5 w-auto fill-current" aria-hidden="true">
                      <path d="M16.4 20.6c-4.2 1.8-8.1 1.7-10.7-.5-2.9-2.4-2.8-6.9.2-11.5C7.6 6 9.8 3.6 12 1.5c-1.4 2.8-2.3 5.5-2.1 7.8.3 3.1 2.7 4.6 6.8 4.1 2.4-.3 5.3-1.1 8.5-2L61 1.8 16.4 20.6z" />
                    </svg>
                  ),
                },
                {
                  publisher: "Adidas",
                  title: "Pro Sports & Studio Kits",
                  href: "/gear-items?search=adidas",
                  excerpt:
                    "Durable training kits and team equipment inspected before every rental.",
                  color: "var(--forest)",
                  icon: (
                    <svg viewBox="0 0 48 32" className="h-3.5 w-auto fill-current" aria-hidden="true">
                      <polygon points="10,28 16,28 10,17 4,20" />
                      <polygon points="20,28 26,28 17,11 11,14" />
                      <polygon points="30,28 36,28 24,5 18,8" />
                    </svg>
                  ),
                },
                {
                  publisher: "Puma",
                  title: "Field & Track Essentials",
                  href: "/gear-items?search=puma",
                  excerpt:
                    "Lightweight conditioning and field gear with transparent day rates.",
                  color: "var(--forest)",
                  icon: (
                    <svg viewBox="0 0 72 24" className="h-3.5 w-auto fill-current" aria-hidden="true">
                      <path d="M51.5 5.2c1.2-1.4 2.8-2.2 4.3-2.1.7 0 1.3.3 1.7.8.8.1 1.8-.3 2.7-.9-.2.8-.8 1.5-1.6 1.8.6.5.9 1.3.8 2.2-.2 1.5-1.3 2.8-2.7 3.3l-1.4.5c-1.4.5-2.4 1.6-2.7 3l-.7 3.4c-.2.9-1 1.5-1.9 1.5h-1.8c.4-1.2.9-2.8 1.2-4.3l-5.7 1.3c-2.6.6-5.2.9-7.9.9-2.2 0-4.3-.3-6.4-.8l-5.2 3.2c-.8.5-1.8.4-2.5-.2l3.8-3.8c-2.8-1-5.5-1.7-8.4-1.8-2.1-.1-4.2.3-6.2 1.1L7 16.3c-.7.3-1.5-.2-1.5-1 0-.5.3-.9.8-1.1l3.6-1.4c2.8-1.1 5.9-1.4 8.9-.9l7.7 1.3c3.5.6 7 .3 10.4-.8l6.8-2.3c2.8-1 5.3-2.6 7.8-4.9z" />
                    </svg>
                  ),
                },
              ]}
            />
          </div>
        </div>

        {/* Right: rental order / invoice panel (interactive status flow) */}
        <div className="relative mx-auto w-full max-w-[560px]">
          <div
            className="absolute -inset-4 -z-10 rounded-[36px] bg-[radial-gradient(ellipse_at_top,rgba(159,232,112,0.18),transparent_60%)] blur-2xl"
            aria-hidden="true"
          />
          <div
            className="rounded-[28px] border border-border bg-card p-5 shadow-[0_24px_70px_-28px_rgba(20,22,21,0.28)] sm:p-7"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocusCapture={() => setPaused(true)}
            onBlurCapture={() => setPaused(false)}
          >
            {/* Card header */}
            <div className="flex items-start justify-between gap-4 border-b border-border pb-5">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                  Rental order
                </p>
                <p className="mt-1 text-lg font-semibold tracking-[-0.02em] text-foreground">
                  Order #GU-2048
                </p>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
                  <MapPin className="h-3.5 w-3.5" />
                  Dhaka, pickup & doorstep delivery
                </p>
              </div>
              <div className="text-right">
                <span className={`inline-flex items-center rounded-full border px-3 py-1 text-[11px] font-semibold ${meta.badge}`}>
                  {status.replace('_', ' ')}
                </span>
                <p className="mt-2 text-xs text-muted-foreground">Updated just now</p>
              </div>
            </div>

            {/* Status stepper */}
            <div className="mt-5">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-medium text-muted-foreground">Order progress</p>
                <button
                  type="button"
                  onClick={() => { setStepIndex(0); setPaused(false); }}
                  className="inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-[11px] font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                  aria-label="Replay order progress"
                >
                  <RotateCcw className="h-3 w-3" />
                  Replay
                </button>
              </div>

              <div className="mt-3 grid grid-cols-5 gap-2">
                {STEPS.map((step, i) => {
                  const done = i <= stepIndex;
                  const current = i === stepIndex;
                  const Icon = step.icon;
                  return (
                    <button
                      key={step.key}
                      type="button"
                      onClick={() => setStepIndex(i)}
                      className="group flex flex-col items-center gap-2 text-center focus-visible:outline-none"
                      aria-label={`Show ${step.label} status`}
                      aria-pressed={current}
                    >
                      <span
                        className={`flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-300 ${
                          done
                            ? 'border-transparent bg-[var(--linen)] text-[var(--forest)] shadow-sm'
                            : 'border-border bg-background text-muted-foreground/60'
                        } ${current ? 'ring-2 ring-[color:color-mix(in_srgb,var(--lime)_55%,transparent)] ring-offset-2 ring-offset-card' : ''}`}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className={`text-[10px] font-semibold leading-tight tracking-[0.01em] ${done ? 'text-foreground' : 'text-muted-foreground/60'}`}>
                        {step.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-muted">
                <motion.div
                  className="h-full rounded-full bg-[var(--forest)]"
                  initial={false}
                  animate={{ width: `${progress}%` }}
                  transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 180, damping: 24 }}
                />
              </div>

              <div className="mt-3 min-h-[40px]">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={status}
                    initial={reduced ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduced ? { opacity: 1 } : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="text-sm leading-relaxed text-muted-foreground"
                  >
                    <span className={`font-medium ${meta.tint}`}>{STEPS[stepIndex].label}:</span>{' '}
                    {meta.message}
                  </motion.p>
                </AnimatePresence>
              </div>
            </div>

            {/* Line items */}
            <div className="mt-5 rounded-[18px] border border-border bg-[var(--background)] p-4">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] bg-[var(--linen)] text-[var(--forest)]">
                    <PackageCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">Sony A7 IV Creator Kit</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">Camera body, 24-70mm lens, 2 batteries</p>
                    <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                      <CalendarDays className="h-3.5 w-3.5" />
                      Apr 12 – Apr 15 <span className="text-muted-foreground/50">·</span> {totals.days} days
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-foreground">{money(totals.subtotal)}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">{money(totals.daily)}/day</p>
                </div>
              </div>

              <div className="mt-4 space-y-2 border-t border-dashed border-border pt-4 text-sm">
                <div className="flex items-center justify-between text-muted-foreground">
                  <span>Subtotal</span>
                  <span>{money(totals.subtotal)}</span>
                </div>
                <div className="flex items-center justify-between text-muted-foreground">
                  <span>Refundable deposit</span>
                  <span>{money(totals.deposit)}</span>
                </div>
                <div className="flex items-center justify-between text-muted-foreground">
                  <span>Service & protection</span>
                  <span>{money(totals.service)}</span>
                </div>
                <div className="flex items-center justify-between border-t border-border pt-3 font-semibold text-foreground">
                  <span>Total</span>
                  <span className="text-base tracking-[-0.02em]">{money(totals.total)}</span>
                </div>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between gap-3 text-[11px] text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-forest" />
                Protected by GearUp checkout
              </span>
              <span className="tabular-nums">Invoice updated live</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
