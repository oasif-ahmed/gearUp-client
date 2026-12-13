import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-background pt-10 sm:pt-16">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          <div className="animate-pop inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-1.5 text-xs font-medium tracking-[-0.005em] text-secondary-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-forest" />
            Equipment rental marketplace
            <span className="text-forest/40">/</span>
            <span className="text-forest/70">Live inventory</span>
          </div>

          <h1
            className="animate-rise mt-7 max-w-[16ch] text-[clamp(3rem,8vw,7.2rem)] font-black uppercase leading-[0.85] tracking-[-0.04em] text-obsidian"
            style={{ animationDelay: "80ms" }}
          >
            Kit up.
            <br />
            <span className="text-forest dark:text-lime">Go further.</span>
          </h1>

          <p
            className="animate-rise mt-7 max-w-[48ch] text-lg leading-[1.5] text-foreground/70"
            style={{ animationDelay: "180ms" }}
          >
            Rent professional-grade outdoor and sports equipment instantly.
            Curated inventory, secure reservations, and doorstep fulfilment —
            no deposit anxiety.
          </p>

          <div
            className="animate-rise mt-9 flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row"
            style={{ animationDelay: "260ms" }}
          >
            <Button asChild size="xl" className="group w-full sm:w-auto">
              <Link href="/gear-items">
                Browse the catalog
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </Button>

            <Button asChild size="xl" variant="outline" className="w-full sm:w-auto">
              <Link href="/about">How it works</Link>
            </Button>
          </div>

          <div
            className="animate-rise mt-9 flex flex-wrap items-center justify-center gap-x-7 gap-y-2 text-sm text-muted-foreground"
            style={{ animationDelay: "340ms" }}
          >
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-forest" />
              PCI-DSS Level 1
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-forest" />
              Stripe &amp; SSLCommerz
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-forest" />
              99.99% uptime
            </span>
          </div>
        </div>

        {/* Gear band */}
        <div
          className="animate-rise relative mt-14 overflow-hidden rounded-[28px] bg-fog"
          style={{ animationDelay: "420ms" }}
        >
          <div className="px-6 pt-10 sm:px-10 sm:pt-12 lg:px-14">
            <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
              <div className="max-w-md">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                  In the rack this week
                </p>

                <p className="mt-3 text-2xl font-bold tracking-[-0.025em] text-forest dark:text-lime sm:text-[2rem] sm:leading-[1.1]">
                  Adjustable dumbbells, tents, boards &amp; more.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <span className="inline-flex items-center gap-2 rounded-full bg-lime px-4 py-2 text-sm font-semibold text-forest">
                    <Sparkles className="h-4 w-4" />
                    From $4 / day
                  </span>

                  <Link
                    href="/gear-items"
                    className="text-sm font-medium text-forest underline underline-offset-4 hover:text-forest/70 dark:text-lime"
                  >
                    See all gear
                  </Link>
                </div>
              </div>

              <span className="inline-flex w-fit items-center gap-2 rounded-full bg-forest px-3.5 py-1.5 text-xs font-semibold text-lime">
                <span className="h-1.5 w-1.5 rounded-full bg-lime" />
                248 items ready
              </span>
            </div>
          </div>

          <div className="mt-8 flex items-end justify-center px-4 sm:mt-6">
            <Image
              src="/gear-showcase/dumbbell-front.png"
              alt="Adjustable dumbbell, front view"
              width={1800}
              height={1014}
              priority
              className="hidden w-[30%] object-contain drop-shadow-[0_18px_16px_rgba(22,51,0,0.18)] sm:block"
            />

            <Image
              src="/gear-showcase/dumbbell-tilted.png"
              alt="Adjustable dumbbell, tilted view"
              width={1800}
              height={1014}
              priority
              className="relative z-10 w-[72%] object-contain drop-shadow-[0_26px_22px_rgba(22,51,0,0.22)] sm:-mx-6 sm:w-[38%]"
            />

            <Image
              src="/gear-showcase/dumbbell-side.png"
              alt="Adjustable dumbbell, side view"
              width={1800}
              height={1014}
              priority
              className="hidden w-[30%] object-contain drop-shadow-[0_18px_16px_rgba(22,51,0,0.18)] sm:block"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
