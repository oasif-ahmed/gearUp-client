import { getAllGearItems } from "@/services/gear-item.service";
import GearItemCard from "@/components/gear/gearItemCard";
import Link from "next/link";
import {
  ShieldCheck,
  Clock,
  Truck,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Hero from "@/components/shared/hero";
import SocialProof15 from "@/components/shared/socialProof";

export const dynamic = 'force-dynamic';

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
      {/* Dynamic Hero Section */}
      <Hero />

      {/* Statistics / Trust Bar */}
      <section className="mt-16 border-y border-border bg-background py-10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="space-y-1">
            <span className="text-3xl sm:text-4xl font-extrabold tracking-[-0.035em] text-forest dark:text-lime">100%</span>
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-[0.12em]">Verified Equipment</p>
          </div>
          <div className="space-y-1">
            <span className="text-3xl sm:text-4xl font-extrabold tracking-[-0.035em] text-forest dark:text-lime">24/7</span>
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-[0.12em]">Secure Reservations</p>
          </div>
          <div className="space-y-1">
            <span className="text-3xl sm:text-4xl font-extrabold tracking-[-0.035em] text-forest dark:text-lime">0-Risk</span>
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-[0.12em]">Deposit Protection</p>
          </div>
          <div className="space-y-1">
            <span className="text-3xl sm:text-4xl font-extrabold tracking-[-0.035em] text-forest dark:text-lime">Fast</span>
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-[0.12em]">Frictionless Checkout</p>
          </div>
        </div>
      </section>

      {/* Featured Equipment Section */}
      {featuredGear.length > 0 && (
        <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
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

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {featuredGear.map((item: any) => (
              <Link
                href={`/gear-items/${item.id}`}
                key={item.id}
                className="block h-full"
              >
                <GearItemCard {...item} />
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Editorial Rule Divider */}
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="w-full h-px bg-border" />
      </div>

      {/* How It Works Workflow Section */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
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

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <Card className="border-0 bg-fog p-7">
            <CardContent className="space-y-4 p-0">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-lime text-sm font-bold text-forest">
                01
              </div>
              <h3 className="text-lg font-semibold text-foreground">
                Explore catalog &amp; add to cart
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Browse professional hardware, review condition specifications, check day rates, and bundle your required kit into your custom cart.
              </p>
            </CardContent>
          </Card>

          <Card className="border-0 bg-fog p-7">
            <CardContent className="space-y-4 p-0">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-lime text-sm font-bold text-forest">
                02
              </div>
              <h3 className="text-lg font-semibold text-foreground">
                Select schedule &amp; checkout
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Define your unified start and end rental dates. Submit your order securely and complete transaction processing through integrated checkout.
              </p>
            </CardContent>
          </Card>

          <Card className="border-0 bg-fog p-7">
            <CardContent className="space-y-4 p-0">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-lime text-sm font-bold text-forest">
                03
              </div>
              <h3 className="text-lg font-semibold text-foreground">
                Deploy &amp; review
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Pick up your equipment or receive delivery. Track fulfillment progress in your customer portal, manage active orders, and leave feedback.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Trust & Guarantee Banner */}
      <section className="bg-forest py-20 text-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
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

          <div className="grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
            <div className="space-y-2 rounded-[10px] border border-white/10 bg-white/[0.04] p-5">
              <ShieldCheck className="mb-1 h-5 w-5 text-lime" />
              <h4 className="font-semibold text-white">Secure payments</h4>
              <p className="leading-relaxed text-white/60">Integrated checkout gateways ensuring encrypted transaction safety.</p>
            </div>

            <div className="space-y-2 rounded-[10px] border border-white/10 bg-white/[0.04] p-5">
              <Clock className="mb-1 h-5 w-5 text-lime" />
              <h4 className="font-semibold text-white">Flexible windows</h4>
              <p className="leading-relaxed text-white/60">Customizable daily billing windows tailored to project scopes.</p>
            </div>

            <div className="space-y-2 rounded-[10px] border border-white/10 bg-white/[0.04] p-5">
              <Truck className="mb-1 h-5 w-5 text-lime" />
              <h4 className="font-semibold text-white">Rapid dispatch</h4>
              <p className="leading-relaxed text-white/60">Quick order confirmation and fulfillment status tracking.</p>
            </div>

            <div className="space-y-2 rounded-[10px] border border-white/10 bg-white/[0.04] p-5">
              <CheckCircle2 className="mb-1 h-5 w-5 text-lime" />
              <h4 className="font-semibold text-white">Verified reviews</h4>
              <p className="leading-relaxed text-white/60">Real customer feedback and gear condition transparency.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Rotating Customer Story Spotlight */}
      <SocialProof15 />

      {/* Minimalist Footer Note */}
      <footer className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 text-sm text-muted-foreground flex flex-col sm:flex-row justify-between items-center gap-4">
        <span>Gear Rental Operations — Est. 2026</span>
        <div className="flex items-center gap-6">
          <Link href="/gear-items" className="hover:text-forest dark:hover:text-lime transition-colors">Catalog directory</Link>
          <Link href="/customer-cart" className="hover:text-forest dark:hover:text-lime transition-colors">Customer portal</Link>
          <Link href="/about" className="hover:text-forest dark:hover:text-lime transition-colors">Terms &amp; info</Link>
        </div>
        <span className="text-forest dark:text-lime font-medium">System active</span>
      </footer>
    </div>
  );
}