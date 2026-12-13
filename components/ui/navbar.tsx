"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface NavItem {
  label: string;
  href: string;
  active?: boolean;
}

export interface NavbarProps extends React.HTMLAttributes<HTMLElement> {
  brand?: string;
  items?: NavItem[];
  action?: React.ReactNode;
  className?: string;
}

export function Navbar({
  brand = "BIGBULL",
  items = [
    { label: "Events", href: "#", active: true },
    { label: "Stubs", href: "#" },
    { label: "Venues", href: "#" },
  ],
  action,
  className,
  ...props
}: NavbarProps) {
  return (
    <header
      className={cn(
        "relative flex w-full select-none items-center justify-between rounded-[10px] border border-border bg-card px-4 py-3 shadow-xs",
        className,
      )}
      {...props}
    >
      {/* Brand */}
      <div className="flex items-center gap-2">
        <span className="flex size-6 items-center justify-center rounded-full bg-lime text-[11px] font-extrabold text-forest">
          B
        </span>
        <span className="text-sm font-bold tracking-tight text-foreground">
          {brand}
        </span>
      </div>

      {/* Nav Links */}
      <nav className="hidden items-center gap-1 rounded-full bg-fog p-1 sm:flex">
        {items.map((item, idx) => (
          <a
            key={idx}
            href={item.href}
            className={cn(
              "rounded-full px-3 py-1.5 text-xs font-semibold transition-colors",
              item.active
                ? "bg-primary text-primary-foreground"
                : "text-foreground/70 hover:bg-linen hover:text-forest",
            )}
          >
            {item.label}
          </a>
        ))}
      </nav>

      {/* Right Action */}
      {action ? (
        <div className="flex items-center gap-2">{action}</div>
      ) : (
        <div className="flex items-center gap-2">
          <span className="rounded-full border border-border bg-fog px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-forest dark:text-lime">
            Admit one
          </span>
        </div>
      )}
    </header>
  );
}

export default Navbar;
