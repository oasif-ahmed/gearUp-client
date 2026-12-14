import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-background pt-16 sm:pt-24">
      <div className="pointer-events-none absolute left-1/2 top-[-14rem] h-[34rem] w-[54rem] -translate-x-1/2 rounded-full bg-lime/10 blur-3xl" />

      <div className="relative mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          <h1
            className="animate-rise mt-0 max-w-[14ch] text-[clamp(3rem,8vw,7.2rem)] font-black uppercase leading-[0.85] tracking-[-0.04em] text-obsidian"
            style={{ animationDelay: "80ms" }}
          >
            Professional equipment.
            <br />
            <span className="text-forest dark:text-lime">Ready when you are.</span>
          </h1>

          <p
            className="animate-rise mt-7 max-w-[52ch] text-lg leading-[1.6] text-foreground/70"
            style={{ animationDelay: "180ms" }}
          >
            Rent premium gear with flexible terms, secure reservations, and
            dependable fulfillment for every project.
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

        </div>
      </div>
    </section>
  );
}
