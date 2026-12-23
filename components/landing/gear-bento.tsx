"use client";

import Link from "next/link";
import { Camera, Dumbbell, Lightbulb, Mic2, PackageCheck, Tent } from "lucide-react";
import MagicBento from "@/components/react-bits/MagicBento";

const Bento = MagicBento as any;

const gearItems: Array<{
  id: string;
  label: string;
  title: string;
  description: string;
  href: string;
  colSpan?: number;
  rowSpan?: number;
  icon: React.ReactNode;
  visual: React.ReactNode;
}> = [
  {
    id: "camera",
    label: "Cameras",
    title: "Camera & cinema",
    description: "Mirrorless bodies, cinema kits, lenses, gimbals, and media ready for set.",
    href: "/gear-items",
    colSpan: 2,
    rowSpan: 2,
    icon: <Camera size={15} strokeWidth={1.8} />,
    visual: (
      <div className="flex h-full min-h-0 flex-1 flex-col justify-end gap-3">
        <div className="grid grid-cols-3 gap-2">
          {["4K bodies", "Prime lenses", "Gimbals"].map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-[var(--forest)]/10 bg-[var(--background)]/80 px-2 py-1 text-center text-[10px] font-medium text-[var(--forest)]/70"
            >
              {tag}
            </span>
          ))}
        </div>
        <div className="rounded-2xl border border-[var(--forest)]/8 bg-[var(--fog)] p-3">
          <div className="flex items-center justify-between text-[11px] text-[var(--forest)]/55">
            <span>Popular kit</span>
            <span className="rounded-full bg-[var(--lime)]/60 px-2 py-0.5 font-medium text-[var(--forest)]">Ready</span>
          </div>
          <p className="mt-2 text-sm font-semibold tracking-[-0.02em] text-[var(--forest)]">Sony FX6 cinema package</p>
          <div className="mt-3 flex gap-1.5">
            {[72, 54, 88, 46, 64].map((h, i) => (
              <span
                key={i}
                className="flex-1 self-end rounded-t-sm bg-[var(--forest)]/12"
                style={{ height: `${h * 0.45}px` }}
              >
                <span
                  className="block w-full rounded-t-sm bg-[var(--forest)]"
                  style={{ height: `${h * 0.22}px`, marginTop: `${h * 0.23}px` }}
                />
              </span>
            ))}
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "audio",
    label: "Audio",
    title: "Audio & studio",
    description: "Clean sound for interviews, podcasts, and field recording.",
    href: "/gear-items",
    icon: <Mic2 size={15} strokeWidth={1.8} />,
    visual: (
      <div className="flex h-full items-end gap-1.5 px-1 pb-1">
        {[28, 52, 36, 68, 44, 76, 58].map((h, i) => (
          <span
            key={i}
            className="flex-1 rounded-full"
            style={{
              height: `${h}%`,
              background: i === 5 ? "var(--forest)" : "rgba(22,51,0,0.14)",
            }}
          />
        ))}
      </div>
    ),
  },
  {
    id: "lighting",
    label: "Lighting",
    title: "Lighting & grip",
    description: "Shape the scene with LEDs, modifiers, stands, and grip.",
    href: "/gear-items",
    icon: <Lightbulb size={15} strokeWidth={1.8} />,
    visual: (
      <div className="relative flex h-full items-center justify-center">
        <div className="absolute h-20 w-20 rounded-full bg-[var(--lime)]/35 blur-2xl" />
        <div className="grid grid-cols-2 gap-2">
          {["Aputure", "Nanlite", "C-stands", "Softbox"].map((item, i) => (
            <span
              key={item}
              className={`rounded-xl border px-2.5 py-2 text-[10px] font-medium ${
                i === 0
                  ? "border-[var(--forest)]/20 bg-[var(--linen)] text-[var(--forest)]"
                  : "border-[var(--forest)]/8 bg-white/70 text-[var(--forest)]/60"
              }`}
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: "training",
    label: "Training",
    title: "Strength & training",
    description: "Adjustable weights, benches, and recovery gear for gyms, events, and studios.",
    href: "/gear-items",
    colSpan: 2,
    rowSpan: 2,
    icon: <Dumbbell size={15} strokeWidth={1.8} />,
    visual: (
      <div className="flex h-full min-h-0 flex-1 flex-col justify-end gap-3">
        <div className="space-y-2 rounded-2xl border border-[var(--forest)]/8 bg-[var(--fog)] p-3">
          {[
            { name: "Adjustable dumbbell set", status: "Available" },
            { name: "Flat / incline bench", status: "Available" },
            { name: "Recovery & mobility kit", status: "Popular" },
          ].map((row) => (
            <div key={row.name} className="flex items-center justify-between gap-3 text-[11px]">
              <div className="flex items-center gap-2 text-[var(--forest)]/75">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--forest)]" />
                <span className="truncate">{row.name}</span>
              </div>
              <span className={row.status === "Popular" ? "font-medium text-[var(--forest)]" : "text-[var(--forest)]/45"}>
                {row.status}
              </span>
            </div>
          ))}
        </div>
        <div className="flex items-center gap-2 text-[10px] text-[var(--forest)]/50">
          <span className="rounded-full bg-[var(--lime)]/50 px-2 py-1 font-medium text-[var(--forest)]">Condition checked</span>
          <span>Transparent day rates</span>
        </div>
      </div>
    ),
  },
  {
    id: "camping",
    label: "Outdoors",
    title: "Camping & outdoors",
    description: "Tents, field kits, and essentials for location work.",
    href: "/gear-items",
    icon: <Tent size={15} strokeWidth={1.8} />,
    visual: (
      <div className="flex h-full items-end justify-between gap-3">
        <div className="space-y-1.5">
          <p className="text-[22px] font-semibold leading-none tracking-[-0.04em] text-[var(--forest)]">24h</p>
          <p className="text-[11px] leading-snug text-[var(--forest)]/55">pickup or<br />delivery window</p>
        </div>
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--linen)] text-[var(--forest)]">
          <Tent size={24} strokeWidth={1.5} />
        </div>
      </div>
    ),
  },
  {
    id: "delivery",
    label: "Support",
    title: "Delivery & support",
    description: "Doorstep delivery, add-ons, and real help when plans change.",
    href: "/gear-items",
    icon: <PackageCheck size={15} strokeWidth={1.8} />,
    visual: (
      <div className="flex h-full flex-col justify-end gap-2">
        {["Doorstep delivery", "Extra batteries", "On-set support"].map((item, i) => (
          <div key={item} className="flex items-center gap-2 text-[11px] text-[var(--forest)]/70">
            <span
              className={`flex h-4 w-4 items-center justify-center rounded-full ${
                i < 2 ? "bg-[var(--forest)] text-white" : "border border-[var(--forest)]/15 bg-white text-transparent"
              }`}
            >
              <svg viewBox="0 0 10 8" className="h-2 w-2 fill-none stroke-current" strokeWidth="1.6">
                <path d="M1 4l2.2 2.2L9 1" />
              </svg>
            </span>
            <span>{item}</span>
          </div>
        ))}
      </div>
    ),
  },
];

export default function GearBento() {
  return (
    <div className="gear-bento-wrap">
      <Bento
        items={gearItems}
        theme="light"
        glowColor="var(--forest)"
        enableSpotlight
        enableBorderGlow
        enableTilt={false}
        enableMagnetism={false}
        enableStars={false}
        clickEffect
        textAutoHide={false}
        columns={4}
        rowHeight={196}
        gap={16}
        radius={24}
        style={{
          "--mb-surface": "linear-gradient(180deg, #fffdf7 0%, #f8f7ef 100%)",
          "--mb-edge": "rgba(20, 22, 21, 0.08)",
          "--mb-highlight": "rgba(255, 255, 255, 0.95)",
          "--mb-shadow": "0 18px 40px -28px rgba(22, 51, 0, 0.18), 0 8px 18px -14px rgba(22, 51, 0, 0.10)",
          "--mb-tile": "linear-gradient(180deg, #fffdf7 0%, #f4f4ee 100%)",
          "--mb-tile-edge": "rgba(22, 51, 0, 0.08)",
          "--mb-tile-highlight": "rgba(255, 255, 255, 0.95)",
          "--mb-tile-shadow": "0 4px 10px -6px rgba(22, 51, 0, 0.16)",
          "--mb-well": "rgba(22, 51, 0, 0.025)",
          "--mb-well-edge": "rgba(22, 51, 0, 0.07)",
          "--mb-ink": "#141615",
          "--mb-muted": "rgba(20, 22, 21, 0.62)",
          "--mb-faint": "rgba(20, 22, 21, 0.28)",
          "--mb-line": "rgba(22, 51, 0, 0.10)",
          "--mb-secondary": "var(--forest)",
          "--mb-secondary-ink": "var(--background)",
          "--mb-cursor-stroke": "var(--background)",
          "--mb-ring": "var(--background)",
          "--mb-focus": "rgba(22, 51, 0, 0.35)",
          "--mb-glow-alpha": "0.45",
          "--mb-spot-alpha": "0.04",
        }}
      />
      <p className="mt-5 text-center text-xs text-[#141615]/45">
        Tap a category to browse live listings.{" "}
        <Link href="/gear-items" className="font-medium text-forest underline decoration-[var(--forest)]/30 underline-offset-4 hover:decoration-[var(--forest)]">
          View full catalog
        </Link>
      </p>
    </div>
  );
}
