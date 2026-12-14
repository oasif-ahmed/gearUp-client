"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ShieldCheck,
  Cpu,
  Workflow,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import WorkflowDiagram from "./workFlowDiagram";

const metrics = [
  { value: "100%", label: "Escrow settlement" },
  { value: "3 tier", label: "RBAC security model" },
  { value: "Sub-s", label: "State synchronisation" },
  { value: "Direct", label: "Vendor fulfilment" },
];

const principles = [
  {
    title: "Predictable logistics",
    body: "We eliminate scheduling uncertainty. Rental availability windows are revalidated in real time against ongoing reservations to prevent double-booking.",
  },
  {
    title: "Financial safeguards",
    body: "Every transaction balances equipment protection for vendors with security deposit transparency for renters through automated gateway integration.",
  },
  {
    title: "High-density UI/UX",
    body: "Built for data clarity: swift modal inspections, zero-distraction navigation, and role-aware surfaces that surface exactly what matters.",
  },
];

const stack = [
  {
    title: "Frontend & state architecture",
    icon: CheckCircle2,
    items: [
      "Next.js App Router: server-side rendering and concurrent data fetching for catalog performance.",
      "URL parameter sync: search query parameters drive detail modal states for link sharing.",
      "Tailwind CSS & Lucide icons: unified visual hierarchy responsive to theme.",
    ],
  },
  {
    title: "Backend & infrastructure layer",
    icon: ShieldCheck,
    items: [
      "Vercel API infrastructure: high-availability serverless API routing.",
      "Image storage pipeline: dynamic media hosting via ImgBB API integrations.",
      "Payment gateways: integrated Stripe and SSLCommerz transaction handlers.",
    ],
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-lime selection:text-forest">
      {/* Hero */}
      <section className="border-b border-border">
        <div className="mx-auto max-w-6xl px-5 pb-16 pt-16 sm:px-8 sm:pt-20">
          <span className="inline-flex items-center gap-2 rounded-full bg-fog px-3.5 py-1.5 text-xs font-semibold text-forest">
            <Sparkles className="h-3.5 w-3.5" />
            Platform narrative
          </span>

          <h1 className="mt-6 max-w-4xl text-4xl leading-[0.98] sm:text-6xl">
            Bridging equipment excess with demand through transparent software.
          </h1>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-12">
            <p className="text-base leading-relaxed text-muted-foreground md:col-span-7">
              Velocity was conceived to solve a structural inefficiency in sports
              and outdoor production: high-grade technical gear sits idle in
              vendor warehouses while athletes, creators, and organisers
              struggle with prohibitive upfront capital costs. Our platform
              provides a verified, automated bridge between inventory providers
              and end-users.
            </p>

            <div className="space-y-3 rounded-[10px] bg-fog p-6 text-sm text-muted-foreground md:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-forest">
                The Velocity mandate
              </p>
              <p>1. Zero unverified stock listings.</p>
              <p>2. Instant deposit escrow and settlement.</p>
              <p>3. Transparent role-based platform access.</p>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl space-y-20 px-5 py-16 sm:px-8 sm:py-20">
        {/* Metrics */}
        <section className="grid grid-cols-2 gap-px overflow-hidden rounded-[10px] border border-border bg-border text-center md:grid-cols-4">
          {metrics.map((m) => (
            <div key={m.label} className="bg-card px-4 py-8">
              <span className="block text-3xl font-extrabold tracking-[-0.035em] text-forest dark:text-lime sm:text-4xl">
                {m.value}
              </span>
              <span className="mt-1.5 block text-xs font-medium text-muted-foreground">
                {m.label}
              </span>
            </div>
          ))}
        </section>

        {/* Principles */}
        <section className="space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
            <h2 className="flex items-center gap-2.5 text-xl sm:text-2xl">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-lime text-forest">
                <Cpu className="h-4 w-4" />
              </span>
              Operational philosophy
            </h2>
            <span className="text-xs font-medium text-muted-foreground">
              Platform principles
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {principles.map((p, i) => (
              <article
                key={p.title}
                className="space-y-4 rounded-[10px] border border-border bg-card p-7 sm:p-8"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-forest text-[12px] font-bold text-lime">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="text-lg text-foreground">{p.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {p.body}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Workflow */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
            <h2 className="flex items-center gap-2.5 text-xl sm:text-2xl">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-lime text-forest">
                <Workflow className="h-4 w-4" />
              </span>
              Interactive platform workflow
            </h2>
            <span className="text-xs font-medium text-muted-foreground">
              React Flow graph · pan &amp; zoom
            </span>
          </div>

          <div className="overflow-hidden rounded-[10px] border border-border bg-card p-2">
            <WorkflowDiagram />
          </div>
        </section>

        {/* Stack */}
        <section className="space-y-8 rounded-[28px] bg-forest p-8 text-white sm:p-12">
          <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-center">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-lime">
                Engineering stack
              </span>
              <h3 className="mt-2 text-2xl text-white sm:text-3xl">
                Technical stack &amp; infrastructure
              </h3>
            </div>
            <Badge
              variant="outline"
              className="self-start border-white/20 text-[10px] font-medium text-white/80 sm:self-auto"
            >
              Production build v2.0
            </Badge>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {stack.map((group) => (
              <div key={group.title} className="space-y-4">
                <h4 className="flex items-center gap-2.5 text-sm font-bold text-white">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-lime">
                    <group.icon className="h-4 w-4" />
                  </span>
                  {group.title}
                </h4>
                <ul className="space-y-3 text-sm leading-relaxed text-white/65">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-lime" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="flex flex-col items-start justify-between gap-8 rounded-[28px] bg-fog px-7 py-12 sm:px-12 md:flex-row md:items-center">
          <div className="max-w-xl space-y-3">
            <span className="inline-flex items-center gap-2 rounded-full bg-forest px-3 py-1.5 text-xs font-semibold text-lime">
              <span className="h-1.5 w-1.5 rounded-full bg-lime" />
              Explore equipment directory
            </span>
            <h2 className="text-2xl leading-[1.05] text-forest dark:text-lime sm:text-4xl">
              Experience the Velocity ecosystem live.
            </h2>
            <p className="text-sm leading-relaxed text-forest/70 dark:text-white/65">
              Browse inventory, test cart synchronisation, and inspect verified
              equipment specs.
            </p>
          </div>

          <Link
            href="/gear-items"
            className="inline-flex h-12 items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Browse catalog
            <ArrowRight className="h-4 w-4" />
          </Link>
        </section>
      </div>
    </div>
  );
}
