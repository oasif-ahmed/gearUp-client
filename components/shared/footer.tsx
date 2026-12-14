"use client";

import React from "react";
import Link from "next/link";
import { GitBranch, MessageSquare, Globe, Mail, Zap } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-forest text-white/60">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid gap-10 md:grid-cols-[1.6fr_1fr_1fr]">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-lime text-forest">
                <Zap className="h-5 w-5 fill-current" />
              </span>
              <span className="text-lg font-extrabold tracking-[-0.04em] text-white">
                Velocity
              </span>
            </Link>

            <p className="max-w-xs text-sm leading-relaxed text-white/55">
              The shared kit room for creators, athletes, and studios. Rent
              professional gear by the day — inspected, insured, and delivered.
            </p>

            <div className="flex items-center gap-2 pt-1">
              {[
                { href: "https://github.com", label: "GitHub", Icon: GitBranch },
                { href: "https://twitter.com", label: "Community", Icon: MessageSquare },
                { href: "https://instagram.com", label: "Website", Icon: Globe },
                { href: "mailto:hello@velocity.app", label: "Email", Icon: Mail },
              ].map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noreferrer"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/60 transition-colors hover:border-lime hover:text-lime"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Explore */}
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-lime">
              Explore
            </p>
            <ul className="space-y-2 text-sm">
              <li><Link href="/gear-items" className="hover:text-white transition-colors">Gear catalog</Link></li>
              <li><Link href="/features" className="hover:text-white transition-colors">Features</Link></li>
              <li><Link href="/about" className="hover:text-white transition-colors">How it works</Link></li>
              <li><Link href="/customer-cart" className="hover:text-white transition-colors">Customer portal</Link></li>
            </ul>
          </div>

          {/* Account */}
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-lime">
              Account
            </p>
            <ul className="space-y-2 text-sm">
              <li><Link href="/login" className="hover:text-white transition-colors">Log in</Link></li>
              <li><Link href="/register" className="hover:text-white transition-colors">Create account</Link></li>
              <li><Link href="/profile" className="hover:text-white transition-colors">Profile</Link></li>
              <li><Link href="/setting" className="hover:text-white transition-colors">Settings</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/55 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Velocity. All rights reserved.</p>
          <div className="flex items-center gap-3">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <span className="text-white/35">•</span>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <span className="text-white/35">•</span>
            <span className="inline-flex items-center gap-1.5 text-lime">
              <span className="h-1.5 w-1.5 rounded-full bg-lime" />
              System active
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
