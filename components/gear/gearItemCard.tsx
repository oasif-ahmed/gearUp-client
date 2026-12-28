"use client";

import React, { useMemo, useRef, useEffect } from "react";
import { Package, ArrowUpRight } from "lucide-react";
import { animate } from "@/lib/animations";

interface GearItemCardProps {
  id: string;
  name: string;
  description: string;
  brand: string;
  images: string[];
  specifications: {
    color?: string;
    weight?: string;
    seasons?: number;
    capacity?: number;
    material?: string;
    setupTime?: string;
    dimensions?: string;
    waterproof?: boolean;
    [key: string]: any;
  };
  condition: string;
  pricePerDay: string | number;
  securityDeposit: string | number;
  quantity: number;
  status: string;
  category: {
    name: string;
    description?: string;
    image?: string;
  };
  createdAt?: string;
  updatedAt?: string;
}

const SPEC_PRIORITY = [
  "material",
  "color",
  "weight",
  "dimensions",
  "capacity",
  "thickness",
  "size",
  "length",
  "width",
  "seasons",
  "setupTime",
  "waterproof",
];

const labelize = (key: string) =>
  key
    .replace(/([A-Z])/g, " $1")
    .replace(/^./, (char) => char.toUpperCase())
    .trim();

const formatCondition = (value: string) =>
  value ? value.charAt(0) + value.slice(1).toLowerCase() : "";

const formatPrice = (price: string | number) =>
  `৳${Number(price).toLocaleString()}`;

const GearItemCard: React.FC<GearItemCardProps> = ({
  name,
  brand,
  images,
  specifications,
  condition,
  pricePerDay,
  securityDeposit,
  quantity,
  status,
  category,
}) => {
  const imageUrl = images?.[0] || "/placeholder-gear.jpg";
  const secondaryImageUrl = images?.[1];
  const cardRef = useRef<HTMLDivElement>(null);

  const isAvailable = status === "AVAILABLE";

  const specs = useMemo(() => {
    const entries = Object.entries(specifications || {}).filter(
      ([, value]) => value !== null && value !== undefined && String(value).trim() !== ""
    );

    // Prefer short, factual values; long marketing phrases read like descriptions.
    const readable = entries.filter(([, value]) => String(value).length <= 20);
    const pool = readable.length >= 3 ? readable : entries;

    return pool
      .sort(([a], [b]) => {
        const ai = SPEC_PRIORITY.indexOf(a);
        const bi = SPEC_PRIORITY.indexOf(b);
        return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi);
      })
      .slice(0, 3)
      .map(([key, value]) => ({
        label: labelize(key),
        value:
          typeof value === "boolean" ? (value ? "Yes" : "No") : String(value),
      }));
  }, [specifications]);

  useEffect(() => {
    if (cardRef.current) {
      animate(cardRef.current, {
        opacity: [0, 1],
        translateY: [24, 0],
        duration: 600,
        easing: "easeOutExpo",
      });
    }
  }, []);

  return (
    <div
      ref={cardRef}
      className="group flex h-full flex-col overflow-hidden rounded-[10px] border border-border bg-card transition-all duration-300 hover:-translate-y-0.5 hover:border-forest/40 hover:shadow-[0_10px_28px_rgba(14,15,12,0.08)]"
    >
      {/* Media */}
      <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-fog">
        <img
          src={imageUrl}
          alt={name}
          className={`h-full w-full transition-all duration-700 group-hover:scale-[1.04] ${
            imageUrl.toLowerCase().includes(".png") ? "object-contain p-3" : "object-cover"
          } ${
            secondaryImageUrl ? "group-hover:opacity-0" : ""
          }`}
        />
        {secondaryImageUrl && (
          <img
            src={secondaryImageUrl}
            alt={`${name} alternate view`}
            className={`absolute inset-0 h-full w-full opacity-0 transition-all duration-700 group-hover:scale-[1.04] group-hover:opacity-100 ${
              secondaryImageUrl.toLowerCase().includes(".png") ? "object-contain p-3" : "object-cover"
            }`}
          />
        )}

        <div className="absolute left-3 top-3 z-10 flex flex-wrap items-center gap-1.5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-lime px-2.5 py-1 text-[10px] font-semibold text-forest">
            <span className="h-1.5 w-1.5 rounded-full bg-forest" />
            {isAvailable ? "Available" : formatCondition(status)}
          </span>
          <span className="rounded-full bg-card px-2.5 py-1 text-[10px] font-semibold text-foreground">
            {formatCondition(condition)}
          </span>
        </div>

        <span className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-card text-forest opacity-0 transition-all duration-300 group-hover:opacity-100 dark:text-lime">
          <ArrowUpRight className="h-4 w-4" />
        </span>

        <div className="absolute inset-x-3 bottom-3 z-10">
          <span className="inline-flex max-w-full items-center gap-1.5 rounded-full bg-forest px-2.5 py-1 text-[10px] font-semibold text-lime">
            <span className="truncate">{category?.name || "General"}</span>
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="truncate text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            {brand || "Standard brand"}
          </span>
          <span className="shrink-0 text-[10px] font-medium text-muted-foreground">
            {quantity > 0 ? `${quantity} available` : "None available"}
          </span>
        </div>

        <h3
          className="mt-1.5 line-clamp-2 min-h-[2.5rem] text-base font-bold leading-snug tracking-[-0.02em] text-foreground"
          title={name}
        >
          {name}
        </h3>

        {/* Specs replace the marketing description */}
        <dl className="mt-4 divide-y divide-border border-y border-border">
          {specs.length > 0 ? (
            specs.map((spec) => (
              <div
                key={spec.label}
                className="flex items-center justify-between gap-3 py-2"
              >
                <dt className="shrink-0 text-[11px] font-medium uppercase tracking-[0.08em] text-muted-foreground">
                  {spec.label}
                </dt>
                <dd
                  className="truncate text-right text-xs font-semibold text-foreground"
                  title={spec.value}
                >
                  {spec.value}
                </dd>
              </div>
            ))
          ) : (
            <div className="flex items-center justify-between gap-3 py-2">
              <dt className="text-[11px] font-medium uppercase tracking-[0.08em] text-muted-foreground">
                Category
              </dt>
              <dd className="text-xs font-semibold text-foreground">
                {category?.name || "General"}
              </dd>
            </div>
          )}
        </dl>

        <div className="mt-auto flex items-end justify-between gap-3 pt-4">
          <div className="min-w-0">
            <p className="flex items-baseline gap-1">
              <span className="text-xl font-extrabold tracking-[-0.03em] text-forest dark:text-lime">
                {formatPrice(pricePerDay)}
              </span>
              <span className="text-xs font-medium text-muted-foreground">
                / day
              </span>
            </p>
            <p className="mt-0.5 truncate text-[10px] text-muted-foreground">
              {formatPrice(securityDeposit)} refundable deposit
            </p>
          </div>

          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-fog px-2.5 py-1 text-[10px] font-semibold text-foreground">
            <Package className="h-3 w-3 text-forest dark:text-lime" />
            {quantity} in stock
          </span>
        </div>
      </div>
    </div>
  );
};

export default GearItemCard;
