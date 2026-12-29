import Link from "next/link";
import { getMe } from "@/services/getMe";
import { getActivePlatformConfig } from "@/lib/get-platform-config";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  Star,
  Truck,
} from "lucide-react";
import Reveal from "@/components/shared/reveal";
import LandingFaq from "@/components/landing/landing-faq";
import AnimatedStat from "@/components/landing/animated-stat";
import HeroActions from "@/components/landing/hero-actions";
import GearBento from "@/components/landing/gear-bento";
import Hero19Rental from "@/components/landing/hero-19-rental";
import PickupPinCluster from "@/components/landing/pickup-pin-cluster";

export const dynamic = "force-dynamic";

const primaryButton =
  "inline-flex h-11 items-center justify-center gap-2 rounded-full bg-forest px-6 text-sm font-medium text-white transition-all duration-300 hover:bg-forest/90 hover:shadow-lg active:scale-[0.97]";
const secondaryButton =
  "inline-flex h-11 items-center justify-center gap-2 rounded-full border border-forest/30 px-6 text-sm font-medium text-forest transition-all duration-300 hover:border-forest hover:bg-linen active:scale-[0.97]";

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
      {children}
    </p>
  );
}

function SectionTitle({
  eyebrow,
  title,
  sub,
  align = "left",
}: {
  eyebrow: string;
  title: React.ReactNode;
  sub?: string;
  align?: "left" | "center";
}) {
  return (
    <Reveal>
      <div
        className={`mb-12 max-w-3xl space-y-5 ${
          align === "center" ? "mx-auto text-center" : ""
        }`}
      >
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="text-3xl font-bold leading-[0.98] tracking-tight text-foreground sm:text-5xl">
          {title}
        </h2>
        {sub && (
          <p
            className={`text-base leading-relaxed text-muted-foreground sm:text-lg ${
              align === "center" ? "mx-auto max-w-xl" : "max-w-xl"
            }`}
          >
            {sub}
          </p>
        )}
      </div>
    </Reveal>
  );
}

export default async function PublicHome() {
  const user = await getMe();
  const activeConfig = await getActivePlatformConfig(user?.email, user?.role, user?.id);
  const inventory = [
    {
      title: "Camera",
      items: ["Cinema camera bodies", "Prime & zoom lenses", "Gimbals & stabilizers", "Memory & power", "Camera cages", "Monitor carts"],
    },
    {
      title: "Audio",
      items: ["Shotgun microphones", "Wireless lav kits", "Field recorders", "Studio monitors", "Audio interfaces", "Boom poles"],
    },
    {
      title: "Lighting",
      items: ["LED panels", "Strobe kits", "Softboxes & umbrellas", "Light stands", "Gels & diffusion", "Power solutions"],
    },
    {
      title: "Grip & support",
      items: ["Tripods", "Dollies & sliders", "C-stands", "Sandbags", "Backdrops", "Road cases"],
    },
    {
      title: "Training",
      items: ["Adjustable dumbbells", "Benches & racks", "Kettlebells", "Resistance kits", "Yoga & mobility", "Recovery gear"],
    },
    {
      title: "Add-ons",
      items: ["Doorstep delivery", "On-set technician", "Extra batteries", "Insurance coverage", "Extended rentals", "Cleaning service"],
    },
  ];

  const steps = [
    {
      n: "01",
      label: "Catalog",
      title: "Digital-first discovery",
      body: "Browse live availability, compare day rates, and read condition notes on the screen before you commit to anything.",
    },
    {
      n: "02",
      label: "Providers",
      title: "Verified local owners",
      body: "Every item comes from a vetted provider with a track record, published ratings, and real customer feedback.",
    },
    {
      n: "03",
      label: "Support",
      title: "Ongoing care & returns",
      body: "Message your provider from the portal, extend a booking, or get help on set — usually answered the same afternoon.",
    },
  ];

  const firstRental = [
    {
      n: "01",
      time: "5 min",
      title: "Tell us the plan",
      body: "What you are shooting, when you need it, and where it has to land. We help you build the right kit.",
    },
    {
      n: "02",
      time: "15 min",
      title: "Condition check",
      body: "Review verified photos, included accessories, and the provider's notes before you confirm the booking.",
    },
    {
      n: "03",
      time: "10 min",
      title: "Pickup or delivery",
      body: "Collect from the listed point or add doorstep delivery. Everything is packed, tested, and ready to work.",
    },
    {
      n: "04",
      time: "5 min",
      title: "Written breakdown",
      body: "Day rate, deposit, and return window in writing before you pay — no surprises when the job is done.",
    },
  ];


  return (
    <div
      style={{ fontFamily: "var(--font-dm-sans), sans-serif" }}
      className="landing-page bg-[var(--background)] text-[#141615] antialiased"
    >
      {/* ── Hero (Hero 19-inspired, GearUp rental billing) ── */}
      <Hero19Rental homepage={activeConfig.homepage} />

      {/* ── Stats ──────────────────────────────────────────── */}
      <section className="border-y border-[#141615]/10 bg-[var(--background)]">
        <div className="mx-auto grid max-w-[1200px] grid-cols-2 gap-y-8 px-6 py-8 sm:px-8 md:grid-cols-4">
          {[
            { target: 4.9, decimals: 1, suffix: "/5", label: "Average gear rating" },
            { target: 500, decimals: 0, suffix: "+", label: "Creators served" },
            { target: 98, decimals: 0, suffix: "%", label: "On-time returns" },
            { target: 24, decimals: 0, suffix: " hrs", label: "Emergency dispatch" },
          ].map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.06}>
              <div className="text-center md:text-left">
                <p className="text-2xl font-medium tracking-[-0.04em] text-[#141615] sm:text-3xl">
                  <AnimatedStat
                    target={stat.target}
                    decimals={stat.decimals}
                    suffix={stat.suffix}
                  />
                </p>
                <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#141615]/45">
                  {stat.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── Services ───────────────────────────────────────── */}
      <section id="services" className="bg-[var(--background)] py-24 sm:py-28">
        <div className="mx-auto max-w-[1200px] px-6 sm:px-8">
          <SectionTitle
            eyebrow={activeConfig.homepage.servicesEyebrow}
            title={
              <>
                Everything your shoot needs,
                <br />
                all in one calm place.
              </>
            }
            sub={activeConfig.homepage.servicesSub}
          />
          <Reveal>
            <div className="mb-8 flex flex-wrap items-center gap-x-7 gap-y-3 text-xs text-[#141615]/55">
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--forest)]" />
                6 curated categories
              </span>
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--forest)]" />
                240+ listed items
              </span>
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--forest)]" />
                Condition-checked weekly
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.04}>
            <GearBento />
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <Link href="/gear-items" className={primaryButton}>
                Book your kit
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/about" className={secondaryButton}>
                See every category
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Full inventory ─────────────────────────────────── */}
      <section className="bg-[var(--background)] py-24 sm:py-28">
        <div className="mx-auto max-w-[1200px] px-6 sm:px-8">
          <SectionTitle
            eyebrow={activeConfig.homepage.inventoryEyebrow}
            title={
              <>
                Every piece of gear you need,
                <br />
                in plain English.
              </>
            }
            sub={activeConfig.homepage.inventorySub}
          />
          <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {inventory.map((group, i) => (
              <Reveal key={group.title} delay={i * 0.05}>
                <div>
                  <h3 className="border-b border-[#141615]/15 pb-4 text-lg font-medium tracking-[-0.02em]">
                    {group.title}
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm text-[#141615]/65"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--forest)]" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Philosophy ─────────────────────────────────────── */}
      <section className="bg-[var(--background)] pb-28 pt-4">
        <div className="mx-auto max-w-[1200px] px-6 sm:px-8">
          <Reveal>
            <blockquote className="max-w-4xl text-2xl leading-[1.15] text-foreground sm:text-4xl">
              “Rental gear should feel clear, reliable, and never rushed.”
            </blockquote>
          </Reveal>
          <div className="mt-20 grid gap-12 lg:grid-cols-2 lg:items-end">
            <SectionTitle
              eyebrow={activeConfig.homepage.whyEyebrow}
              title={
                <>
                  Professional grade,
                  <br />
                  with a human touch.
                </>
              }
            />
            <Reveal delay={0.1}>
              <div className="space-y-7">
                <p className="text-base leading-relaxed text-[#141615]/60">
                  We listen before we recommend. Every kit starts with your
                  shoot, your schedule, and an honest conversation about what
                  will actually help you get it done.
                </p>
                <ul className="space-y-4">
                  {[
                    "Condition notes and photos before you pay",
                    "Conservative, transparent rental terms",
                    "A calm process even on a deadline",
                  ].map((line) => (
                    <li key={line} className="flex items-start gap-3 text-sm">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[var(--forest)]" />
                      <span className="text-[#141615]/75">{line}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/about" className={primaryButton}>
                  {activeConfig.homepage.whyCtaLabel}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── How it works ───────────────────────────────────── */}
      <section className="bg-[var(--background)] py-24 sm:py-28">
        <div className="mx-auto max-w-[1200px] px-6 sm:px-8">
          <SectionTitle
            eyebrow={activeConfig.homepage.howItWorksEyebrow}
            title={
              <>
                Transform your next production
                <br />
                and keep it moving.
              </>
            }
            sub={activeConfig.homepage.howItWorksSub}
            align="center"
          />
          <div className="grid gap-5 md:grid-cols-3">
            {steps.map((step, i) => (
              <Reveal key={step.n} delay={i * 0.08}>
                <div className="flex h-full flex-col rounded-[24px] border border-[#141615]/10 bg-white p-8">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-[#141615]/40">{step.n}</span>
                    <span className="rounded-full bg-[var(--linen)] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--forest)]">
                      {step.label}
                    </span>
                  </div>
                  <h3 className="mt-12 text-xl font-medium tracking-[-0.03em]">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#141615]/60">
                    {step.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonial ────────────────────────────────────── */}
      <section className="bg-[var(--background)] pb-24">
        <div className="mx-auto max-w-[1200px] px-6 sm:px-8">
          <Reveal>
            <div className="rounded-[28px] bg-[var(--fog)] p-8 sm:p-14">
              <div className="flex gap-1 text-[var(--forest)]">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <blockquote className="mt-6 max-w-3xl text-xl leading-[1.25] text-foreground sm:text-3xl">
                “I had not rented production gear in years and was bracing for a
                complicated process. Instead I got every inclusion explained,
                the full cost before anything started, and a kit that worked
                perfectly on set.”
              </blockquote>
              <p className="mt-8 text-sm font-medium">
                Rachel Okonjo
                <span className="font-normal text-[#141615]/50">
                  {" "}
                  · Filmmaker since 2024 · Austin, TX
                </span>
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── First rental ───────────────────────────────────── */}
      <section className="bg-[var(--background)] py-24 sm:py-28">
        <div className="mx-auto max-w-[1200px] px-6 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-[1fr_0.9fr] lg:items-start">
            <div>
              <SectionTitle
                eyebrow={activeConfig.homepage.firstRentalEyebrow}
                title={
                  <>
                    A few minutes, and nothing
                    <br />
                    you did not agree to.
                  </>
                }
                sub={activeConfig.homepage.firstRentalSub}
              />
              <div className="grid gap-5 sm:grid-cols-2">
                {firstRental.map((step, i) => (
                  <Reveal key={step.n} delay={i * 0.06}>
                    <div className="h-full rounded-[24px] bg-white p-8">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#141615]/40">
                          Step {step.n}
                        </span>
                        <span className="text-xs font-medium text-[#141615]/45">{step.time}</span>
                      </div>
                      <h3 className="mt-6 text-xl font-medium tracking-[-0.03em]">
                        {step.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#141615]/60">
                        {step.body}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
              <Reveal delay={0.2}>
                <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                  <Link href="/gear-items" className={primaryButton}>
                    Start your first rental
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link href="/customer-cart" className={secondaryButton}>
                    Open customer portal
                  </Link>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.12}>
              <div className="lg:sticky lg:top-24">
                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                  Pickup & delivery, mapped
                </p>
                <PickupPinCluster />
                <p className="mt-4 max-w-[354px] text-sm leading-relaxed text-[#141615]/60">
                  Pick up in person or choose doorstep delivery. Tap a point to see how your gear gets to you.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>


      {/* ── Pricing & payments ─────────────────────────────── */}
      <section className="bg-[var(--background)] py-24 sm:py-28">
        <div className="mx-auto grid max-w-[1200px] gap-14 px-6 sm:px-8 lg:grid-cols-2">
          <SectionTitle
            eyebrow={activeConfig.homepage.pricingEyebrow}
            title={
              <>
                Know what you owe
                <br />
                before you start.
              </>
            }
            sub={activeConfig.homepage.pricingSub}
          />
          <Reveal delay={0.1}>
            <div className="space-y-6">
              <div className="rounded-[24px] bg-[var(--fog)] p-8">
                <h3 className="text-lg font-medium tracking-[-0.03em]">
                  Published daily rates
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#141615]/60">
                  Each item shows its day rate, weekly rate, and refundable
                  deposit. Extensions are priced on the same page — no special
                  request required.
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {["Visa", "Mastercard", "Amex", "Apple Pay", "Bank transfer"].map(
                    (label) => (
                      <span
                        key={label}
                        className="rounded-full border border-[#141615]/15 bg-white px-3 py-1.5 text-xs text-[#141615]/65"
                      >
                        {label}
                      </span>
                    ),
                  )}
                </div>
              </div>
              <div className="rounded-[24px] border border-[#141615]/10 p-8">
                <h3 className="text-lg font-medium tracking-[-0.03em]">
                  Working with a team?
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#141615]/60">
                  Approved studios and production companies can rent on invoice
                  with consolidated monthly billing and a single point of
                  contact for the whole kit.
                </p>
              </div>
              <Link href="/register" className={primaryButton}>
                Create an account
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── FAQ ────────────────────────────────────────────── */}
      <section className="bg-[var(--background)] py-24 sm:py-28">
        <div className="mx-auto grid max-w-[1200px] gap-12 px-6 sm:px-8 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionTitle
            eyebrow={activeConfig.homepage.faqEyebrow}
            title={<>Get to know your options.</>}
            sub={activeConfig.homepage.faqSubtext}
          />
          <Reveal delay={0.1}>
            <LandingFaq />
          </Reveal>
        </div>
      </section>

      {/* ── Closing CTA ────────────────────────────────────── */}
      <section className="bg-[var(--background)] px-6 py-20 sm:px-8 sm:py-24">
        <Reveal>
          <div className="mx-auto max-w-[1200px] rounded-[28px] bg-forest px-8 py-16 text-center text-white sm:px-14">
            <p className="mb-6 flex items-center justify-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--lime)]">
              <Sparkles className="h-4 w-4" />
              Ready when you are
            </p>
            <h2 className="mx-auto max-w-2xl text-3xl font-bold leading-[0.98] tracking-tight sm:text-5xl">
              Your next project starts with one easy rental.
            </h2>
            <p className="mx-auto mt-5 max-w-lg text-sm leading-relaxed text-white/55">
              Verified gear, published rates, and providers who answer. New
              creators welcome.
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/gear-items"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[var(--lime)] px-6 text-sm font-medium text-[var(--forest)] transition-all duration-300 hover:bg-white active:scale-[0.97]"
              >
                Browse the catalog
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/register"
                className="inline-flex h-11 items-center justify-center rounded-full border border-white/25 px-6 text-sm font-medium text-white transition-all duration-300 hover:border-white active:scale-[0.97]"
              >
                Create an account
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ── Delivery note ──────────────────────────────────── */}
      <section className="border-t border-[#141615]/10 bg-[var(--background)] py-6">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-center gap-3 px-6 text-center text-sm text-[var(--forest)] sm:flex-row sm:px-8 sm:text-left">
          <Truck className="h-5 w-5 shrink-0" />
          <p>
            Doorstep delivery available on most listings — select it at checkout
            and we will confirm your window the day before.
          </p>
        </div>
      </section>
    </div>
  );
}
