"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ShieldCheck,
  Search,
  UserCheck,
  Store,
  Sparkles,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

const sections = [
  {
    label: "Public & Customer Modules",
    note: "Client-facing experience",
    icon: Search,
    cards: [
      {
        title: "Public discovery",
        icon: Search,
        tag: "Open access",
        rows: [
          {
            title: "Global gear directory",
            body: "Browse available sports and outdoor equipment with real-time stock indicators and high-res media galleries.",
          },
          {
            title: "Advanced filtering",
            body: "Quickly sort inventory items by category, price ranges, brand classifications, and availability status.",
          },
          {
            title: "Detailed technical specs",
            body: "Inspect item conditions, daily rental rates, security deposits, and customised technical parameter sheets.",
          },
        ],
      },
      {
        title: "Customer portal & checkout",
        icon: UserCheck,
        tag: "Renter workspace",
        rows: [
          {
            title: "Rental order booking",
            body: "Select start and end reservation windows, configure item quantities, and submit rental orders directly.",
          },
          {
            title: "Secure gateway payments",
            body: "Process transactions safely using integrated payment gateways like Stripe and SSLCommerz.",
          },
          {
            title: "Verified reviews & ratings",
            body: "Post, edit, and delete equipment ratings and feedback comments upon completing rental returns.",
          },
        ],
      },
    ],
  },
  {
    label: "Provider & Administrative Controls",
    note: "Backend operations",
    icon: Store,
    cards: [
      {
        title: "Provider operations",
        icon: Store,
        tag: "Vendor suite",
        rows: [
          {
            title: "Inventory CRUD control",
            body: "Add, update, or remove gear units from your active storefront catalog with custom image attachments.",
          },
          {
            title: "Incoming order tracking",
            body: "Monitor reservation requests in real time as customer payments are confirmed.",
          },
          {
            title: "Status progression",
            body: "Advance order fulfilment lifecycles by confirming requests, marking items picked up, and completing returns.",
          },
        ],
      },
      {
        title: "Admin command center",
        icon: ShieldCheck,
        tag: "Moderator portal",
        rows: [
          {
            title: "User account moderation",
            body: "View all registered customers and providers, review role designations, and instantly suspend or activate accounts.",
          },
          {
            title: "Global inventory audit",
            body: "Oversee all platform gear listings, rental transactions, and revenue metrics in one centralised view.",
          },
          {
            title: "Category taxonomy management",
            body: "Create, modify, and organise platform categories to keep equipment classification seamless.",
          },
        ],
      },
    ],
  },
];

export default function FeaturesPage() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-lime selection:text-forest">
      {/* Hero */}
      <section className="border-b border-border">
        <div className="mx-auto max-w-6xl px-5 pb-16 pt-16 sm:px-8 sm:pt-20">
          <span className="inline-flex items-center gap-2 rounded-full bg-fog px-3.5 py-1.5 text-xs font-semibold text-forest">
            <Sparkles className="h-3.5 w-3.5" />
            Platform capabilities
          </span>

          <h1 className="mt-6 max-w-3xl text-4xl leading-[0.98] sm:text-6xl">
            Feature suites built for modern equipment logistics.
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Velocity is structured around four operational tiers. Explore public
            cataloguing, customer rental workflows, vendor inventory controls,
            and centralised administrative oversight.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl space-y-20 px-5 py-16 sm:px-8 sm:py-20">
        {sections.map((section) => (
          <section key={section.label} className="space-y-8">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
              <h2 className="flex items-center gap-2.5 text-xl sm:text-2xl">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-lime text-forest">
                  <section.icon className="h-4 w-4" />
                </span>
                {section.label}
              </h2>
              <span className="text-xs font-medium text-muted-foreground">
                {section.note}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {section.cards.map((card) => (
                <article
                  key={card.title}
                  className="rounded-[10px] border border-border bg-card p-7 sm:p-8"
                >
                  <div className="flex items-center justify-between gap-3 border-b border-border pb-4">
                    <span className="flex items-center gap-2.5 text-base font-bold tracking-[-0.02em] text-foreground">
                      <card.icon className="h-4 w-4 text-primary" />
                      {card.title}
                    </span>
                    <Badge variant="outline" className="text-[10px] font-medium">
                      {card.tag}
                    </Badge>
                  </div>

                  <ul className="mt-5 space-y-3">
                    {card.rows.map((row, i) => (
                      <li
                        key={row.title}
                        className="flex items-start gap-3 rounded-[10px] bg-fog/70 p-4"
                      >
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-card text-[11px] font-bold text-forest">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <div className="space-y-0.5">
                          <strong className="block text-sm font-semibold text-foreground">
                            {row.title}
                          </strong>
                          <span className="text-sm leading-relaxed text-muted-foreground">
                            {row.body}
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>
        ))}

        {/* CTA */}
        <section className="overflow-hidden rounded-[28px] bg-forest px-7 py-12 text-white sm:px-12 sm:py-14">
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div className="max-w-xl space-y-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold text-lime">
                <span className="h-1.5 w-1.5 rounded-full bg-lime" />
                Ready to experience Velocity?
              </span>
              <h2 className="text-2xl leading-[1.05] text-lime sm:text-4xl">
                Try the live gear directory and rental booking system.
              </h2>
              <p className="text-sm leading-relaxed text-white/65">
                Browse listings, test the cart flow, and explore integrated
                review handling directly on the platform.
              </p>
            </div>

            <Link
              href="/gear-items"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-lime px-6 text-sm font-semibold text-forest transition-colors hover:bg-lime/85"
            >
              Browse directory
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
