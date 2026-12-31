import { getMe } from "@/services/getMe";
import { getActivePlatformConfig } from "@/lib/get-platform-config";
import Hero19Rental from "@/components/landing/hero-19-rental";
import Reveal from "@/components/shared/reveal";
import LandingFaq from "@/components/landing/landing-faq";
import AnimatedStat from "@/components/landing/animated-stat";
import GearBento from "@/components/landing/gear-bento";
import PickupPinCluster from "@/components/landing/pickup-pin-cluster";
import Link from "next/link";
import { ArrowRight, Check, CheckCircle2, Sparkles, Star, Truck } from "lucide-react";

export const dynamic = "force-dynamic";

const primaryButton =
  "inline-flex h-11 items-center justify-center gap-2 rounded-full bg-forest px-6 text-sm font-medium text-white transition-all duration-300 hover:bg-forest/90 hover:shadow-lg active:scale-[0.97]";
const secondaryButton =
  "inline-flex h-11 items-center justify-center gap-2 rounded-full border border-forest/30 px-6 text-sm font-medium text-forest transition-all duration-300 hover:border-forest hover:bg-linen active:scale-[0.97]";

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">{children}</p>;
}

function SectionTitle({ eyebrow, title, sub, align = "left" }: { eyebrow: string; title: React.ReactNode; sub?: string; align?: "left" | "center" }) {
  return (
    <Reveal>
      <div className={`mb-12 max-w-3xl space-y-5 ${align === "center" ? "mx-auto text-center" : ""}`}>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="text-3xl font-bold leading-[0.98] tracking-tight text-foreground sm:text-5xl">{title}</h2>
        {sub && <p className={`text-base leading-relaxed text-muted-foreground sm:text-lg ${align === "center" ? "mx-auto max-w-xl" : "max-w-xl"}`}>{sub}</p>}
      </div>
    </Reveal>
  );
}

export default async function PublicHome() {
  await getMe(); // keep auth cookie read behavior stable
  const { config } = await getActivePlatformConfig();
  const homepage = config.homepage;

  const steps = [
    { n: "01", label: "Catalog", title: "Digital-first discovery", body: "Browse live availability, compare day rates, and read condition notes before you commit." },
    { n: "02", label: "Providers", title: "Verified local owners", body: "Every item comes from a vetted provider with a track record and real customer feedback." },
    { n: "03", label: "Support", title: "Ongoing care & returns", body: "Message support, extend a booking, or get help — usually answered the same afternoon." },
  ];

  const firstRental = [
    { n: "01", time: "5 min", title: "Tell us the plan", body: "What you need, when you need it, and where it has to land." },
    { n: "02", time: "15 min", title: "Condition check", body: "Review photos, included accessories, and notes before you confirm." },
    { n: "03", time: "10 min", title: "Pickup or delivery", body: "Collect or add delivery. Everything is packed and ready." },
    { n: "04", time: "5 min", title: "Written breakdown", body: "Rate, deposit, and return window in writing before you pay." },
  ];

  return (
    <div style={{ fontFamily: "var(--font-dm-sans), sans-serif" }} className="landing-page bg-[var(--background)] text-[#141615] antialiased">
      <Hero19Rental homepage={homepage} />

      <section className="border-y border-[#141615]/10 bg-[var(--background)]">
        <div className="mx-auto grid max-w-[1200px] grid-cols-2 gap-y-8 px-6 py-8 sm:px-8 md:grid-cols-4">
          {[
            { target: 4.9, decimals: 1, suffix: "/5", label: "Average rating" },
            { target: 500, decimals: 0, suffix: "+", label: "Customers served" },
            { target: 98, decimals: 0, suffix: "%", label: "On-time returns" },
            { target: 24, decimals: 0, suffix: " hrs", label: "Support response" },
          ].map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.06}>
              <div className="text-center md:text-left">
                <p className="text-2xl font-medium tracking-[-0.04em] text-[#141615] sm:text-3xl">
                  <AnimatedStat target={stat.target} decimals={stat.decimals} suffix={stat.suffix} />
                </p>
                <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#141615]/45">{stat.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="services" className="bg-[var(--background)] py-24 sm:py-28">
        <div className="mx-auto max-w-[1200px] px-6 sm:px-8">
          <SectionTitle eyebrow={homepage.servicesEyebrow} title={<>Everything you need,<br />all in one calm place.</>} sub={homepage.servicesSub} />
          <Reveal delay={0.04}><GearBento /></Reveal>
          <Reveal delay={0.2}>
            <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <Link href="/gear-items" className={primaryButton}>Book your kit <ArrowRight className="h-4 w-4" /></Link>
              <Link href="/about" className={secondaryButton}>See every category</Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-[var(--background)] py-24 sm:py-28">
        <div className="mx-auto max-w-[1200px] px-6 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-end">
            <SectionTitle eyebrow={homepage.whyEyebrow} title={<>Professional grade,<br />with a human touch.</>} />
            <Reveal delay={0.1}>
              <div className="space-y-7">
                <p className="text-base leading-relaxed text-[#141615]/60">{homepage.inventorySub}</p>
                <ul className="space-y-4">
                  {["Condition notes and photos before you pay", "Conservative, transparent rental terms", "A calm process even on a deadline"].map((line) => (
                    <li key={line} className="flex items-start gap-3 text-sm">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[var(--forest)]" />
                      <span className="text-[#141615]/75">{line}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/about" className={primaryButton}>{homepage.whyCtaLabel} <ArrowRight className="h-4 w-4" /></Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-[var(--background)] py-24 sm:py-28">
        <div className="mx-auto max-w-[1200px] px-6 sm:px-8">
          <SectionTitle eyebrow={homepage.howItWorksEyebrow} title={<>A simple process<br />that keeps you moving.</>} sub={homepage.howItWorksSub} align="center" />
          <div className="grid gap-5 md:grid-cols-3">
            {steps.map((step, i) => (
              <Reveal key={step.n} delay={i * 0.08}>
                <div className="flex h-full flex-col rounded-[24px] border border-[#141615]/10 bg-white p-8">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-[#141615]/40">{step.n}</span>
                    <span className="rounded-full bg-[var(--linen)] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--forest)]">{step.label}</span>
                  </div>
                  <h3 className="mt-12 text-xl font-medium tracking-[-0.03em]">{step.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#141615]/60">{step.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[var(--background)] py-24 sm:py-28">
        <div className="mx-auto max-w-[1200px] px-6 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-[1fr_0.9fr] lg:items-start">
            <div>
              <SectionTitle eyebrow={homepage.firstRentalEyebrow} title={<>A few minutes, and nothing<br />you did not agree to.</>} sub={homepage.firstRentalSub} />
              <div className="grid gap-5 sm:grid-cols-2">
                {firstRental.map((step, i) => (
                  <Reveal key={step.n} delay={i * 0.06}>
                    <div className="h-full rounded-[24px] bg-white p-8">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#141615]/40">Step {step.n}</span>
                        <span className="text-xs font-medium text-[#141615]/45">{step.time}</span>
                      </div>
                      <h3 className="mt-6 text-xl font-medium tracking-[-0.03em]">{step.title}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#141615]/60">{step.body}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
            <Reveal delay={0.12}>
              <div className="lg:sticky lg:top-24">
                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">Pickup & delivery, mapped</p>
                <PickupPinCluster />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-[var(--background)] py-24 sm:py-28">
        <div className="mx-auto grid max-w-[1200px] gap-14 px-6 sm:px-8 lg:grid-cols-2">
          <SectionTitle eyebrow={homepage.pricingEyebrow} title={<>Know what you owe<br />before you start.</>} sub={homepage.pricingSub} />
          <Reveal delay={0.1}>
            <div className="space-y-6">
              <div className="rounded-[24px] bg-[var(--fog)] p-8">
                <h3 className="text-lg font-medium tracking-[-0.03em]">Published daily rates</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#141615]/60">Each item shows its rate and refundable deposit before checkout.</p>
              </div>
              <Link href="/register" className={primaryButton}>Create an account <ArrowRight className="h-4 w-4" /></Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-[var(--background)] py-24 sm:py-28">
        <div className="mx-auto grid max-w-[1200px] gap-12 px-6 sm:px-8 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionTitle eyebrow={homepage.faqEyebrow} title={<>Get to know your options.</>} sub={homepage.faqSubtext} />
          <Reveal delay={0.1}><LandingFaq /></Reveal>
        </div>
      </section>

      <section className="bg-[var(--background)] px-6 py-20 sm:px-8 sm:py-24">
        <Reveal>
          <div className="mx-auto max-w-[1200px] rounded-[28px] bg-forest px-8 py-16 text-center text-white sm:px-14">
            <p className="mb-6 flex items-center justify-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--lime)]"><Sparkles className="h-4 w-4" />Ready when you are</p>
            <h2 className="mx-auto max-w-2xl text-3xl font-bold leading-[0.98] tracking-tight sm:text-5xl">Your next rental starts here.</h2>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link href="/gear-items" className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[var(--lime)] px-6 text-sm font-medium text-[var(--forest)] transition-all duration-300 hover:bg-white active:scale-[0.97]">Browse the catalog <ArrowRight className="h-4 w-4" /></Link>
              <Link href="/register" className="inline-flex h-11 items-center justify-center rounded-full border border-white/25 px-6 text-sm font-medium text-white transition-all duration-300 hover:border-white active:scale-[0.97]">Create an account</Link>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
