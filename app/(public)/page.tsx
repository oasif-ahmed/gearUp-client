import { getAllGearItems } from "@/services/gear-item.service";
import GearItemCard from "@/components/gear/gearItemCard";
import Link from "next/link";
import Image from "next/image";
import {
  ShieldCheck,
  Clock,
  Truck,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Hero from "@/components/shared/hero";
import SocialProof15 from "@/components/shared/socialProof";
import BrandMarquee from "@/components/shared/brand-marquee";
import Reveal from "@/components/shared/reveal";

export const dynamic = "force-dynamic";

export default async function PublicHome() {
  let featuredGear = [];
  try {
    const response = await getAllGearItems();
    featuredGear = response?.data?.gearItems?.slice(0, 3) || [];
  } catch (err) {
    console.error("Failed to fetch featured gear", err);
  }

  return (
    <div className="min-h-screen w-full bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
      <Hero />

      <BrandMarquee />

      {/* Featured Equipment Section */}
      {featuredGear.length > 0 && (
        <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
          <Reveal>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-10 gap-4">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground block mb-3">
                  Curated selection
                </span>
                <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.05] text-foreground">
                  Featured hardware
                </h2>
              </div>
              <Link
                href="/gear-items"
                className="flex items-center gap-1 text-sm font-medium text-forest underline underline-offset-4 hover:text-forest/70 dark:text-lime"
              >
                View all inventory &rarr;
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {featuredGear.map((item: any, index: number) => (
              <Reveal key={item.id} delay={index * 0.08}>
                <Link href={`/gear-items/${item.id}`} className="block h-full">
                  <GearItemCard {...item} />
                </Link>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* Visual showcase grid */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pb-20 sm:pb-24">
        <Reveal>
          <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground block mb-3">
                Built for real work
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.05] text-foreground max-w-2xl">
                Gear that shows up ready.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              From studio sessions to field shoots, explore equipment curated for
              performance and reliability.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:grid-rows-2">
          <Reveal className="md:col-span-7 md:row-span-2" delay={0.02}>
            <div className="group relative flex h-full min-h-[340px] flex-col justify-between overflow-hidden rounded-[24px] border border-border bg-fog p-6 sm:p-8">
              <div className="relative z-10 flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                    Featured collection
                  </p>
                  <h3 className="mt-3 max-w-[12ch] text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-forest dark:text-lime leading-[1.05]">
                    Strength &amp; training essentials.
                  </h3>
                </div>
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-lime text-forest">
                  <ArrowUpRight className="h-5 w-5" />
                </span>
              </div>
              <div className="relative mt-8 flex items-end justify-center">
                <div className="absolute bottom-6 left-1/2 h-40 w-[70%] -translate-x-1/2 rounded-full bg-lime/20 blur-3xl" />
                <Image
                  src="/gear-showcase/dumbbell-tilted.png"
                  alt="Adjustable dumbbell"
                  width={1800}
                  height={1014}
                  className="relative z-10 w-full max-w-[620px] object-contain drop-shadow-[0_24px_24px_rgba(22,51,0,0.2)] transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>
            </div>
          </Reveal>

          <Reveal className="md:col-span-5" delay={0.1}>
            <div className="group relative overflow-hidden rounded-[24px] border border-border bg-card p-6 min-h-[260px] flex flex-col justify-between">
              <div className="relative z-10">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                  Precision detail
                </p>
                <p className="mt-2 text-xl font-semibold tracking-[-0.02em] text-foreground">
                  Inspected before every rental.
                </p>
              </div>
              <div className="mt-6 flex justify-end">
                <Image
                  src="/gear-showcase/dumbbell-front.png"
                  alt="Dumbbell front view"
                  width={1200}
                  height={900}
                  className="w-[85%] max-w-[320px] object-contain drop-shadow-[0_16px_18px_rgba(22,51,0,0.16)] transition-transform duration-500 group-hover:-translate-y-1"
                />
              </div>
            </div>
          </Reveal>

          <Reveal className="md:col-span-5" delay={0.16}>
            <div className="group relative overflow-hidden rounded-[24px] border border-border bg-forest p-6 min-h-[260px] flex flex-col justify-between">
              <div className="relative z-10">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-lime/80">
                  Ready to deploy
                </p>
                <p className="mt-2 text-xl font-semibold tracking-[-0.02em] text-white max-w-[14ch]">
                  Built for every angle of work.
                </p>
              </div>
              <div className="mt-6 flex justify-end">
                <Image
                  src="/gear-showcase/dumbbell-side.png"
                  alt="Dumbbell side view"
                  width={1200}
                  height={900}
                  className="w-[85%] max-w-[320px] object-contain brightness-110 drop-shadow-[0_18px_20px_rgba(0,0,0,0.28)] transition-transform duration-500 group-hover:-translate-y-1"
                />
              </div>
              <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-lime/10 blur-2xl" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Editorial Rule Divider */}
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="w-full h-px bg-border" />
      </div>

      {/* How It Works Workflow Section */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-4">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              System workflow
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.05] text-foreground">
              Seamless rental architecture in 3 steps
            </h2>
            <p className="text-base text-muted-foreground leading-relaxed">
              Designed for creators, professionals, and expedition teams requiring zero downtime.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              n: "01",
              title: "Explore catalog & add to cart",
              body: "Browse professional hardware, review condition specifications, check day rates, and bundle your required kit into your custom cart.",
            },
            {
              n: "02",
              title: "Select schedule & checkout",
              body: "Define your unified start and end rental dates. Submit your order securely and complete transaction processing through integrated checkout.",
            },
            {
              n: "03",
              title: "Deploy & review",
              body: "Pick up your equipment or receive delivery. Track fulfillment progress in your customer portal, manage active orders, and leave feedback.",
            },
          ].map((step, i) => (
            <Reveal key={step.n} delay={i * 0.08}>
              <Card className="border-0 bg-fog p-7 h-full">
                <CardContent className="space-y-4 p-0">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-lime text-sm font-bold text-forest">
                    {step.n}
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">{step.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{step.body}</p>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Trust & Guarantee Banner */}
      <section className="bg-forest py-20 text-white overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <Reveal>
            <div className="space-y-6">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-lime">
                Enterprise reliability
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl leading-[1.05] text-lime">
                Engineered for complete peace of mind
              </h2>
              <p className="text-base text-white/65 leading-relaxed max-w-lg">
                Every asset listed in our catalog undergoes rigorous diagnostic and physical inspection before deployment. Manage all your rental receipts, transactions, and live status reports directly from your dashboard.
              </p>
              <div className="pt-2">
                <Button
                  asChild
                  className="bg-lime text-forest hover:bg-lime/90 px-7 h-12 text-sm"
                >
                  <Link href="/customer-cart">Access customer portal</Link>
                </Button>
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
            {[
              { Icon: ShieldCheck, title: "Secure payments", body: "Integrated checkout gateways ensuring encrypted transaction safety." },
              { Icon: Clock, title: "Flexible windows", body: "Customizable daily billing windows tailored to project scopes." },
              { Icon: Truck, title: "Rapid dispatch", body: "Quick order confirmation and fulfillment status tracking." },
              { Icon: CheckCircle2, title: "Verified reviews", body: "Real customer feedback and gear condition transparency." },
            ].map((item, i) => (
              <Reveal key={item.title} delay={i * 0.06}>
                <div className="space-y-2 rounded-[10px] border border-white/10 bg-white/[0.04] p-5 h-full">
                  <item.Icon className="mb-1 h-5 w-5 text-lime" />
                  <h4 className="font-semibold text-white">{item.title}</h4>
                  <p className="leading-relaxed text-white/60">{item.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <SocialProof15 />
    </div>
  );
}
