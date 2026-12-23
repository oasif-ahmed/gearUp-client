'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  Backpack,
  Camera,
  CheckCircle2,
  Compass,
  Flashlight,
  Lightbulb,
  Luggage,
  Mic,
  Mountain,
  Package,
  ShieldCheck,
  Tent,
  Truck,
  Video,
  Wrench,
} from 'lucide-react';

type LayoutId = 'studio' | 'field' | 'travel';

type KitModule = {
  id: string;
  label: string;
  note: string;
  icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
  color: string;
  accent: string;
  layouts: Record<
    LayoutId,
    { x: number; y: number; w: number; h: number; z: number; rotate?: number; scale?: number; hidden?: boolean }
  >;
};

/**
 * Hero 59 (React Bits Pro) adaptation for GearUp.
 * Preserves the original Hero 59 structure: split hero, layout picker,
 * and an interactive isometric composition that rebuilds by modules.
 * Only the content and modules are adapted to the GearUp rental marketplace.
 */
const MODULES: KitModule[] = [
  {
    id: 'case',
    label: 'Gear Case',
    note: 'Protected & tracked',
    icon: Package,
    color: '#fffdf7',
    accent: 'var(--forest)',
    layouts: {
      studio: { x: 42, y: 156, w: 228, h: 124, z: 1 },
      field: { x: 54, y: 168, w: 210, h: 118, z: 1 },
      travel: { x: 64, y: 168, w: 190, h: 112, z: 1 },
    },
  },
  // Studio modules
  {
    id: 'camera',
    label: 'Cinema Camera',
    note: 'Pro body, shoot-ready',
    icon: Camera,
    color: '#F7F4EA',
    accent: 'var(--forest)',
    layouts: {
      studio: { x: 72, y: 72, w: 124, h: 92, z: 4 },
      field: { x: 188, y: 62, w: 108, h: 82, z: 3, scale: 0.95 },
      travel: { x: 54, y: 68, w: 118, h: 88, z: 4 },
    },
  },
  {
    id: 'light',
    label: 'LED Light Panel',
    note: 'Soft, balanced light',
    icon: Lightbulb,
    color: '#FFF8E8',
    accent: '#D8956A',
    layouts: {
      studio: { x: 208, y: 40, w: 98, h: 136, z: 2 },
      field: { x: 252, y: 128, w: 84, h: 74, z: 2, scale: 0.9, rotate: 4 },
      travel: { x: 236, y: 148, w: 78, h: 66, z: 2, scale: 0.85, hidden: false },
    },
  },
  {
    id: 'mic',
    label: 'Studio Mic',
    note: 'Clean audio capture',
    icon: Mic,
    color: '#F3F8F4',
    accent: '#7FB59A',
    layouts: {
      studio: { x: 214, y: 188, w: 112, h: 80, z: 5 },
      field: { x: 18, y: 118, w: 92, h: 72, z: 2, scale: 0.9 },
      travel: { x: 206, y: 58, w: 98, h: 74, z: 5, scale: 0.94 },
    },
  },
  {
    id: 'tripod',
    label: 'Tripod & Grip',
    note: 'Stable, smooth shots',
    icon: Wrench,
    color: '#F6F3EF',
    accent: '#8C6A52',
    layouts: {
      studio: { x: 10, y: 96, w: 94, h: 88, z: 2, rotate: -6 },
      field: { x: 18, y: 52, w: 88, h: 80, z: 2, rotate: -5, scale: 0.95 },
      travel: { x: 18, y: 116, w: 84, h: 78, z: 2, rotate: -4, scale: 0.92 },
    },
  },
  // Field modules
  {
    id: 'tent',
    label: 'Trail Tent',
    note: '2-person, weather-ready',
    icon: Tent,
    color: '#F4F8F1',
    accent: '#6F8F5E',
    layouts: {
      studio: { x: 18, y: 206, w: 96, h: 72, z: 0, scale: 0.7, hidden: true },
      field: { x: 64, y: 74, w: 132, h: 92, z: 4 },
      travel: { x: 248, y: 56, w: 76, h: 60, z: 1, scale: 0.75, hidden: true },
    },
  },
  {
    id: 'backpack',
    label: 'Adventure Pack',
    note: 'Carry the essentials',
    icon: Backpack,
    color: '#FBF6EE',
    accent: '#B07A52',
    layouts: {
      studio: { x: 248, y: 120, w: 80, h: 70, z: 0, scale: 0.7, hidden: true },
      field: { x: 208, y: 176, w: 118, h: 92, z: 5 },
      travel: { x: 182, y: 116, w: 108, h: 86, z: 3 },
    },
  },
  {
    id: 'outdoor',
    label: 'Outdoor Tools',
    note: 'Ready for the trail',
    icon: Compass,
    color: '#F7F5F0',
    accent: '#7A7F68',
    layouts: {
      studio: { x: 250, y: 70, w: 70, h: 60, z: 0, scale: 0.7, hidden: true },
      field: { x: 132, y: 246, w: 148, h: 58, z: 6 },
      travel: { x: 18, y: 206, w: 88, h: 68, z: 0, scale: 0.75, hidden: true },
    },
  },
  // Travel modules
  {
    id: 'luggage',
    label: 'Travel Case',
    note: 'Cabin-ready & durable',
    icon: Luggage,
    color: '#F6F4F8',
    accent: '#7C859E',
    layouts: {
      studio: { x: 120, y: 246, w: 120, h: 54, z: 0, scale: 0.7, hidden: true },
      field: { x: 20, y: 206, w: 96, h: 72, z: 0, scale: 0.75, hidden: true },
      travel: { x: 200, y: 176, w: 120, h: 98, z: 5 },
    },
  },
  {
    id: 'portable',
    label: 'Portable Kit',
    note: 'Compact essentials',
    icon: Flashlight,
    color: '#FFF9F0',
    accent: '#D89B5F',
    layouts: {
      studio: { x: 150, y: 40, w: 72, h: 60, z: 0, scale: 0.7, hidden: true },
      field: { x: 248, y: 56, w: 72, h: 60, z: 0, scale: 0.7, hidden: true },
      travel: { x: 102, y: 246, w: 150, h: 58, z: 6 },
    },
  },
];

const LAYOUTS: { id: LayoutId; label: string; sub: string; caption: string }[] = [
  { id: 'studio', label: 'Studio', sub: 'Shoot-ready setup', caption: 'A full studio kit, ready to roll' },
  { id: 'field', label: 'Field', sub: 'Outdoor & adventure', caption: 'Packed for the outdoors, nothing missing' },
  { id: 'travel', label: 'Travel', sub: 'Compact carry', caption: 'Light, compact, and carry-on ready' },
];

const spring = { type: 'spring' as const, stiffness: 260, damping: 28, mass: 0.8 };

export default function Hero59Gear() {
  const [layout, setLayout] = useState<LayoutId>('studio');
  const reduced = useReducedMotion();
  const active = useMemo(() => LAYOUTS.find((l) => l.id === layout)!, [layout]);

  return (
    <section className="bg-[var(--background)] overflow-hidden">
      <div className="mx-auto grid max-w-[1200px] items-center gap-12 px-6 pb-20 pt-14 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:pb-28 lg:pt-20">
        {/* Left: interactive isometric gear composition (Hero 59 layout) */}
        <div className="order-2 lg:order-1">
          <div className="relative mx-auto w-full max-w-[580px]">
            <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                  Build your kit
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  <span className="font-medium text-foreground">{active.label}</span>
                  <span className="text-muted-foreground/60"> · {active.sub}</span>
                </p>
              </div>

              {/* Layout picker */}
              <div
                className="inline-flex items-center gap-1 rounded-full border border-border bg-card p-1 shadow-sm"
                role="radiogroup"
                aria-label="Kit layout"
              >
                {LAYOUTS.map((l) => {
                  const isActive = l.id === layout;
                  return (
                    <button
                      key={l.id}
                      type="button"
                      role="radio"
                      aria-checked={isActive}
                      onClick={() => setLayout(l.id)}
                      className={`relative rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                        isActive ? 'text-primary-foreground' : 'text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="hero59-layout-pill"
                          className="absolute inset-0 rounded-full bg-primary"
                          transition={reduced ? { duration: 0 } : spring}
                        />
                      )}
                      <span className="relative z-10">{l.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="relative overflow-hidden rounded-[30px] border border-border bg-[linear-gradient(180deg,#fffdf8_0%,#f6f3ea_100%)] p-5 sm:p-6 shadow-[0_24px_70px_-24px_rgba(20,22,21,0.20)]">
              {/* floor grid */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-70"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, rgba(20,22,21,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(20,22,21,0.035) 1px, transparent 1px)',
                  backgroundSize: '28px 28px',
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-8 left-10 right-10 h-44 rounded-[999px] bg-[radial-gradient(ellipse_at_center,rgba(20,22,21,0.10)_0%,rgba(20,22,21,0.0)_72%)] blur-[2px]"
              />

              <div className="relative mx-auto h-[340px] w-full max-w-[360px] sm:h-[390px] sm:max-w-[380px]">
                {/* Isometric platform */}
                <div
                  aria-hidden="true"
                  className="absolute left-1/2 top-[212px] h-[176px] w-[292px] -translate-x-1/2"
                  style={{ perspective: '900px' }}
                >
                  <div
                    className="absolute inset-0 rounded-[30px] border border-[#d8d5c8] bg-[#efece1]"
                    style={{ transform: 'rotateX(62deg) rotateZ(-45deg)', transformOrigin: 'center' }}
                  />
                  <div
                    className="absolute inset-[14px] rounded-[22px] border border-[#d8d5c8]/80 bg-[#f8f6ee]"
                    style={{ transform: 'rotateX(62deg) rotateZ(-45deg)', transformOrigin: 'center' }}
                  />
                  <div
                    className="absolute inset-[34px] rounded-[16px] border border-[#d8d5c8]/50 bg-[#fbfaf3]"
                    style={{ transform: 'rotateX(62deg) rotateZ(-45deg)', transformOrigin: 'center' }}
                  />
                </div>

                {/* Modules rebuild per layout */}
                {MODULES.map((mod) => {
                  const pos = mod.layouts[layout];
                  const Icon = mod.icon;
                  const visible = !pos.hidden;
                  return (
                    <motion.div
                      key={mod.id}
                      className="absolute"
                      initial={false}
                      animate={{
                        left: pos.x,
                        top: pos.y,
                        width: pos.w,
                        height: pos.h,
                        rotate: pos.rotate ?? 0,
                        scale: (pos.scale ?? 1) * (visible ? 1 : 0.82),
                        opacity: visible ? 1 : 0,
                        zIndex: pos.z,
                      }}
                      transition={reduced ? { duration: 0 } : spring}
                      style={{ pointerEvents: visible ? 'auto' : 'none' }}
                      aria-hidden={!visible}
                    >
                      <motion.div
                        className="group relative h-full w-full"
                        whileHover={reduced || !visible ? undefined : { y: -4, scale: 1.01 }}
                        transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                      >
                        {/* depth/shadow plate */}
                        <div
                          aria-hidden="true"
                          className="absolute left-[6px] top-[6px] h-full w-full rounded-[16px] border border-black/[0.05]"
                          style={{ background: 'rgba(20,22,21,0.06)' }}
                        />
                        <div
                          className="relative flex h-full w-full flex-col justify-between rounded-[16px] border border-border p-3 shadow-[0_8px_18px_-10px_rgba(20,22,21,0.35)]"
                          style={{ background: mod.color }}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <span
                              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] border border-black/[0.06]"
                              style={{
                                background: 'color-mix(in srgb, var(--linen) 72%, white)',
                                color: mod.accent,
                              }}
                            >
                              <Icon className="h-[18px] w-[18px]" />
                            </span>
                            <span
                              className="mt-1 h-2 w-2 rounded-full"
                              style={{
                                background: mod.accent,
                                boxShadow: `0 0 0 4px color-mix(in srgb, ${mod.accent} 14%, transparent)`,
                              }}
                            />
                          </div>
                          <div className="min-w-0">
                            <p className="truncate text-[13px] font-semibold tracking-[-0.02em] text-foreground">
                              {mod.label}
                            </p>
                            <p className="truncate text-[11px] text-muted-foreground">{mod.note}</p>
                          </div>
                        </div>
                      </motion.div>
                    </motion.div>
                  );
                })}

                {/* layout caption */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={layout}
                    initial={reduced ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduced ? { opacity: 1 } : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="absolute bottom-1 left-1 inline-flex items-center gap-2 rounded-full border border-border bg-card/92 px-3 py-1.5 text-[11px] font-medium text-muted-foreground shadow-sm backdrop-blur-sm"
                  >
                    <span className="h-1.5 w-1.5 rounded-full" style={{ background: 'var(--forest)' }} />
                    {active.caption}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            <p className="mt-3 text-center text-[11px] text-muted-foreground">
              Pick a layout — the kit rebuilds itself.
            </p>
          </div>
        </div>

        {/* Right: GearUp hero content */}
        <div className="order-1 space-y-7 lg:order-2">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            The GearUp rental kit
          </p>

          <h1 className="max-w-2xl text-4xl leading-[0.98] tracking-[-0.035em] text-foreground sm:text-6xl">
            Build the right kit.
            <br />
            <span className="text-foreground/55">Rent it by the day.</span>
          </h1>

          <p className="max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
            Pick your setup, explore the equipment you need, and rent verified gear from
            trusted providers. Enjoy transparent pricing, real-time availability, and
            convenient doorstep delivery.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="/gear-items"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-forest px-7 text-sm font-medium text-white transition-all duration-300 hover:bg-forest/90 hover:shadow-lg active:scale-[0.97]"
            >
              Browse gear
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/register"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-forest/30 bg-transparent px-7 text-sm font-medium text-forest transition-all duration-300 hover:border-forest hover:bg-linen active:scale-[0.97]"
            >
              List your gear
            </Link>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-3 pt-2 text-sm text-muted-foreground">
            {[
              { icon: ShieldCheck, label: 'Verified providers' },
              { icon: CheckCircle2, label: 'Live availability' },
              { icon: Truck, label: 'Secure checkout' },
            ].map(({ icon: Icon, label }) => (
              <span key={label} className="inline-flex items-center gap-2">
                <Icon className="h-4 w-4 text-forest" aria-hidden="true" />
                {label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
