import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Camera,
  Check,
  CheckCircle2,
  Clock,
  Dumbbell,
  Lightbulb,
  Mic2,
  ShieldCheck,
  Sparkles,
  Star,
  Truck,
} from "lucide-react";
import Reveal from "@/components/shared/reveal";
import LandingFaq from "@/components/landing/landing-faq";
import AnimatedStat from "@/components/landing/animated-stat";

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

export default function PublicHome() {
  const services = [
    {
      n: "01",
      Icon: Camera,
      title: "Cameras & cinema",
      body: "Mirrorless bodies, cinema cameras, and complete production kits with lenses and media included.",
      popular: [
        "Sony FX6 cinema kit",
        "Canon C70 body",
        "24–70mm f/2.8 lens",
        "DJI RS4 gimbal",
        "Atomos Ninja monitor",
      ],
    },
    {
      n: "02",
      Icon: Mic2,
      title: "Audio & studio",
      body: "Field recorders, microphones, monitors, and interfaces for clean sound in any environment.",
      popular: [
        "Sennheiser MKH 416",
        "Rode Wireless GO II",
        "Zoom F6 recorder",
        "Shure SM7B",
        "Genelec studio monitors",
      ],
    },
    {
      n: "03",
      Icon: Lightbulb,
      title: "Lighting & grip",
      body: "LED panels, strobes, stands, and modifiers to shape the light exactly how you need it.",
      popular: [
        "Aputure 600d Pro",
        "Nanlite Forza 300",
        "C-stand kit",
        "Softbox & diffusion set",
        "Slider & dolly",
      ],
    },
    {
      n: "04",
      Icon: Dumbbell,
      title: "Strength & training",
      body: "Adjustable dumbbells, benches, and training equipment for shoots, events, and studios.",
      popular: [
        "Adjustable dumbbell set",
        "Flat / incline bench",
        "Kettlebell rack",
        "Resistance band kit",
        "Mobility & recovery kit",
      ],
    },
  ];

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

  const providers = [
    { initials: "AM", name: "Alex Morgan", role: "Owner · Camera & cinema", detail: "Verified provider since 2022" },
    { initials: "KS", name: "Kenji Sato", role: "Owner · Audio & studio", detail: "Verified provider since 2021" },
    { initials: "PR", name: "Priya Raman", role: "Owner · Lighting & grip", detail: "Verified provider since 2023" },
    { initials: "JL", name: "Jordan Lee", role: "Owner · Training equipment", detail: "Verified provider since 2022" },
  ];

  return (
    <div
      style={{ fontFamily: "var(--font-dm-sans), sans-serif" }}
      className="landing-page bg-[#fbfaf3] text-[#141615] antialiased"
    >
      {/* ── Hero ───────────────────────────────────────────── */}
      <section className="bg-[#fbfaf3]">
        <div className="mx-auto grid max-w-[1200px] items-center gap-14 px-6 pb-20 pt-14 sm:px-8 lg:grid-cols-2 lg:pb-28 lg:pt-20">
          <div className="space-y-8">
            <Reveal>
              <h1 className="max-w-3xl text-4xl leading-[0.98] text-foreground sm:text-6xl">
                Feel ready for every shoot.
              </h1>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
                Professional equipment with clear pricing, verified providers,
                and a calmer rental from browse to wrap. Built for creators,
                studios, and teams who cannot afford downtime.
              </p>
            </Reveal>
            <Reveal delay={0.14}>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link href="/gear-items" className={primaryButton}>
                  Browse the catalog
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="#services" className={secondaryButton}>
                  Explore our services
                </Link>
              </div>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="space-y-3 pt-1">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                  Working with top brands
                </p>
                <div className="flex flex-wrap items-center gap-7 text-muted-foreground/60">
                  {/* Nike */}
                  <svg
                    aria-label="Nike"
                    viewBox="0 0 64 24"
                    className="h-5 w-auto fill-current"
                  >
                    <path d="M16.4 20.6c-4.2 1.8-8.1 1.7-10.7-.5-2.9-2.4-2.8-6.9.2-11.5C7.6 6 9.8 3.6 12 1.5c-1.4 2.8-2.3 5.5-2.1 7.8.3 3.1 2.7 4.6 6.8 4.1 2.4-.3 5.3-1.1 8.5-2L61 1.8 16.4 20.6z" />
                  </svg>
                  {/* Adidas */}
                  <svg
                    aria-label="Adidas"
                    viewBox="0 0 48 32"
                    className="h-5 w-auto fill-current"
                  >
                    <polygon points="10,28 16,28 10,17 4,20" />
                    <polygon points="20,28 26,28 17,11 11,14" />
                    <polygon points="30,28 36,28 24,5 18,8" />
                  </svg>
                  {/* Puma */}
                  <svg
                    aria-label="Puma"
                    viewBox="0 0 72 24"
                    className="h-5 w-auto fill-current"
                  >
                    <path d="M51.5 5.2c1.2-1.4 2.8-2.2 4.3-2.1.7 0 1.3.3 1.7.8.8.1 1.8-.3 2.7-.9-.2.8-.8 1.5-1.6 1.8.6.5.9 1.3.8 2.2-.2 1.5-1.3 2.8-2.7 3.3l-1.4.5c-1.4.5-2.4 1.6-2.7 3l-.7 3.4c-.2.9-1 1.5-1.9 1.5h-1.8c.4-1.2.9-2.8 1.2-4.3l-5.7 1.3c-2.6.6-5.2.9-7.9.9-2.2 0-4.3-.3-6.4-.8l-5.2 3.2c-.8.5-1.8.4-2.5-.2l3.8-3.8c-2.8-1-5.5-1.7-8.4-1.8-2.1-.1-4.2.3-6.2 1.1L7 16.3c-.7.3-1.5-.2-1.5-1 0-.5.3-.9.8-1.1l3.6-1.4c2.8-1.1 5.9-1.4 8.9-.9l7.7 1.3c3.5.6 7 .3 10.4-.8l6.8-2.3c2.8-1 5.3-2.6 7.8-4.9z" />
                  </svg>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="relative mx-auto w-full max-w-[520px]">
            <div className="relative rounded-[30px] border border-[#141615]/15 bg-[#fffdf7] p-3 shadow-[0_28px_70px_rgba(22,51,0,0.14)] sm:p-4">
              <div className="relative aspect-[4/3.35] overflow-hidden rounded-[20px] border border-[#141615]/10 bg-[#e9f2d6] ring-1 ring-inset ring-white/70">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,#f6fbeb_0%,#e9f2d6_70%)]" />
                <Image
                  src="/gear-showcase/dumbbell-tilted.png"
                  alt="Professional adjustable dumbbell ready for rental"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-contain p-10 drop-shadow-[0_26px_28px_rgba(22,51,0,0.22)] sm:p-14"
                />
                <span className="absolute left-5 top-5 rounded-full bg-white/80 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-forest backdrop-blur">
                  Featured rental
                </span>
              </div>
              <p className="pb-1 pt-4 text-center text-[10px] font-medium uppercase tracking-[0.22em] text-[#141615]/40">
                GearUp · Studio essentials
              </p>

              <div className="absolute -right-3 top-10 w-44 rounded-2xl border border-[#141615]/10 bg-white/95 p-4 shadow-xl backdrop-blur sm:-right-6">
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-medium tracking-[-0.04em]">4.9</span>
                  <span className="flex text-[#4d7a2d]">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <Star key={i} className="h-3 w-3 fill-current" />
                    ))}
                  </span>
                </div>
                <p className="mt-1 text-xs leading-snug text-[#141615]/55">
                  from 500+ creator reviews
                </p>
              </div>
              <div className="absolute -bottom-5 -left-3 flex items-center gap-3 rounded-2xl bg-forest px-4 py-3 text-white shadow-xl sm:-left-6">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#9fe870] text-[#163300]">
                  <Clock className="h-4 w-4" />
                </span>
                <span>
                  <span className="block text-[10px] uppercase tracking-[0.14em] text-white/55">
                    Next availability
                  </span>
                  <span className="block text-sm font-medium">Today, 2:30 PM</span>
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Stats ──────────────────────────────────────────── */}
      <section className="border-y border-[#141615]/10 bg-[#fbfaf3]">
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
      <section id="services" className="bg-[#fbfaf3] py-24 sm:py-28">
        <div className="mx-auto max-w-[1200px] px-6 sm:px-8">
          <SectionTitle
            eyebrow="Our services"
            title={
              <>
                Everything your shoot needs,
                <br />
                all in one calm place.
              </>
            }
            sub="From camera bodies to training equipment, rent it under one roof from providers who already know the kit."
          />
          <Reveal>
            <div className="mb-8 flex flex-wrap items-center gap-x-7 gap-y-3 text-xs text-[#141615]/55">
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#4d7a2d]" />
                4 curated categories
              </span>
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#4d7a2d]" />
                240+ listed items
              </span>
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#4d7a2d]" />
                Condition-checked weekly
              </span>
            </div>
          </Reveal>

          <div className="grid gap-5 md:grid-cols-2">
            {services.map((service, i) => (
              <Reveal key={service.n} delay={i * 0.06}>
                <Link
                  href="/gear-items"
                  className="group flex h-full flex-col overflow-hidden rounded-[24px] border border-[#141615]/10 bg-white transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(22,51,0,0.10)]"
                >
                  <div className="relative flex h-32 items-center justify-between overflow-hidden bg-[#f4f4f1] px-7">
                    <span className="text-sm font-medium text-[#141615]/40">{service.n}</span>
                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-forest shadow-sm transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-105">
                      <service.Icon className="h-6 w-6" />
                    </span>
                    <span className="pointer-events-none absolute -right-12 -top-20 h-48 w-48 rounded-full bg-linen/80 blur-2xl" />
                  </div>

                  <div className="flex flex-1 flex-col p-7">
                    <h3 className="text-xl font-medium tracking-[-0.03em]">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#141615]/60">
                      {service.body}
                    </p>

                    <div className="mt-7">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#141615]/45">
                        Popular right now
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {service.popular.slice(0, 3).map((item) => (
                          <span
                            key={item}
                            className="rounded-full border border-[#141615]/10 bg-[#fbfaf3] px-3 py-1.5 text-xs text-[#141615]/65"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>

                    <span className="mt-auto flex items-center gap-1.5 pt-8 text-sm font-medium text-forest">
                      Explore category
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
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
      <section className="bg-[#fbfaf3] py-24 sm:py-28">
        <div className="mx-auto max-w-[1200px] px-6 sm:px-8">
          <SectionTitle
            eyebrow="Full inventory"
            title={
              <>
                Every piece of gear you need,
                <br />
                in plain English.
              </>
            }
            sub="No jargon, no mystery codes. If we do not stock something, we will point you to a trusted specialist who does."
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
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#4d7a2d]" />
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
      <section className="bg-[#fbfaf3] pb-28 pt-4">
        <div className="mx-auto max-w-[1200px] px-6 sm:px-8">
          <Reveal>
            <blockquote className="max-w-4xl text-2xl leading-[1.15] text-foreground sm:text-4xl">
              “Rental gear should feel clear, reliable, and never rushed.”
            </blockquote>
          </Reveal>
          <div className="mt-20 grid gap-12 lg:grid-cols-2 lg:items-end">
            <SectionTitle
              eyebrow="A different kind of rental"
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
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#4d7a2d]" />
                      <span className="text-[#141615]/75">{line}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/about" className={primaryButton}>
                  Why GearUp
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── How it works ───────────────────────────────────── */}
      <section className="bg-[#fbfaf3] py-24 sm:py-28">
        <div className="mx-auto max-w-[1200px] px-6 sm:px-8">
          <SectionTitle
            eyebrow="How it works"
            title={
              <>
                Transform your next production
                <br />
                and keep it moving.
              </>
            }
            sub="Three things make the difference between a kit that holds you back and one that just works."
            align="center"
          />
          <div className="grid gap-5 md:grid-cols-3">
            {steps.map((step, i) => (
              <Reveal key={step.n} delay={i * 0.08}>
                <div className="flex h-full flex-col rounded-[24px] border border-[#141615]/10 bg-white p-8">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-[#141615]/40">{step.n}</span>
                    <span className="rounded-full bg-[#e9f2d6] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#2f4a1a]">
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
      <section className="bg-[#fbfaf3] pb-24">
        <div className="mx-auto max-w-[1200px] px-6 sm:px-8">
          <Reveal>
            <div className="rounded-[28px] bg-[#f4f4f1] p-8 sm:p-14">
              <div className="flex gap-1 text-[#4d7a2d]">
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
      <section className="bg-[#fbfaf3] py-24 sm:py-28">
        <div className="mx-auto max-w-[1200px] px-6 sm:px-8">
          <SectionTitle
            eyebrow="Your first rental"
            title={
              <>
                A few minutes, and nothing
                <br />
                you did not agree to.
              </>
            }
            sub="Here is exactly how a first booking goes, and what you can expect from start to finish."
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
      </section>

      {/* ── Providers ──────────────────────────────────────── */}
      <section className="bg-[#fbfaf3] pb-28">
        <div className="mx-auto max-w-[1200px] px-6 sm:px-8">
          <SectionTitle
            eyebrow="Verified providers"
            title={
              <>
                The people who will
                <br />
                actually be in the room.
              </>
            }
            sub="You work with the same provider each time. Every verification below is public and checked before a listing goes live."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {providers.map((person, i) => (
              <Reveal key={person.name} delay={i * 0.06}>
                <div className="h-full rounded-[24px] bg-white p-7">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#e9f2d6] text-sm font-semibold text-[#2f4a1a]">
                    {person.initials}
                  </div>
                  <h3 className="mt-7 text-lg font-medium tracking-[-0.03em]">
                    {person.name}
                  </h3>
                  <p className="mt-1 text-sm text-[#141615]/55">{person.role}</p>
                  <p className="mt-6 flex items-center gap-2 text-xs text-[#141615]/45">
                    <ShieldCheck className="h-4 w-4 text-[#4d7a2d]" />
                    {person.detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Pricing & payments ─────────────────────────────── */}
      <section className="bg-[#fbfaf3] py-24 sm:py-28">
        <div className="mx-auto grid max-w-[1200px] gap-14 px-6 sm:px-8 lg:grid-cols-2">
          <SectionTitle
            eyebrow="Pricing & payments"
            title={
              <>
                Know what you owe
                <br />
                before you start.
              </>
            }
            sub="Every rate, deposit, and add-on is shown on the listing. You will never get a surprise bill after the wrap."
          />
          <Reveal delay={0.1}>
            <div className="space-y-6">
              <div className="rounded-[24px] bg-[#f4f4f1] p-8">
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
      <section className="bg-[#fbfaf3] py-24 sm:py-28">
        <div className="mx-auto grid max-w-[1200px] gap-12 px-6 sm:px-8 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionTitle
            eyebrow="Good to know"
            title={<>Get to know your options.</>}
            sub="Still unsure about something? Email hello@gearup.app — a team member answers, not an automated loop."
          />
          <Reveal delay={0.1}>
            <LandingFaq />
          </Reveal>
        </div>
      </section>

      {/* ── Closing CTA ────────────────────────────────────── */}
      <section className="bg-[#fbfaf3] px-6 py-20 sm:px-8 sm:py-24">
        <Reveal>
          <div className="mx-auto max-w-[1200px] rounded-[28px] bg-forest px-8 py-16 text-center text-white sm:px-14">
            <p className="mb-6 flex items-center justify-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9fe870]">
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
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#9fe870] px-6 text-sm font-medium text-[#163300] transition-all duration-300 hover:bg-white active:scale-[0.97]"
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
      <section className="border-t border-[#141615]/10 bg-[#fbfaf3] py-6">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-center gap-3 px-6 text-center text-sm text-[#2f4a1a] sm:flex-row sm:px-8 sm:text-left">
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
