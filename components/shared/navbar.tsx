
"use client";

import React, { useState, useEffect, useTransition, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import {
  Menu,
  X,
  User,
  Settings,
  LogOut,
  LayoutDashboard,
  ShieldAlert,
  Sun,
  Moon,
  Zap,
} from "lucide-react";
import { logoutUser } from "@/services/auth.service";
import { useTheme } from "@/components/theme-provider";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  profile?: {
    profilePhoto: string;
  };
}

interface NavbarProps {
  user?: User | null;
  k?: number;
}

export default function Navbar({ user, k }: NavbarProps) {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const navPillRef = useRef<HTMLDivElement>(null);
  const [pillStyle, setPillStyle] = useState<{ left: number; width: number } | null>(null);

  useEffect(() => {
    const container = navPillRef.current;
    if (!container) return;
    const activeEl = container.querySelector<HTMLElement>('[data-active="true"]');
    if (activeEl) {
      setPillStyle({ left: activeEl.offsetLeft, width: activeEl.offsetWidth });
    } else {
      setPillStyle(null);
    }
  }, [pathname]);

  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isPending, startTransition] = useTransition();
  const [mounted, setMounted] = useState(false);

  const { theme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  // Scroll compression effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogout = () => {
    startTransition(async () => {
      await logoutUser();
    });
  };

  const getInitials = (name: string) => {
    return (
      name
        ?.split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase() || "U"
    );
  };

  // Role checks
  const userRole = user?.role?.toUpperCase();

  const isProvider = userRole === "PROVIDER";
  const isAdmin = userRole === "ADMIN";
  const isCustomer = userRole === "CUSTOMER";

  // Helper for active link highlighting
  const isActive = (path: string) => pathname === path;

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Gear Items", href: "/gear-items" },
    { name: "Features", href: "/features" },
    { name: "About", href: "/about" },
  ];

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b transition-all duration-300 ease-out ${
        isScrolled
          ? "border-border bg-background shadow-[0_4px_20px_rgba(22,51,0,0.06)]"
          : "border-transparent bg-background"
      }`}
    >
      <nav
        className={`mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-4 transition-all duration-300 ease-out sm:px-6 lg:px-8 md:grid md:grid-cols-[1fr_auto_1fr] ${
          isScrolled ? "h-14" : "h-[72px]"
        }`}
      >
        {/* Brand */}
        <Link href="/" className="flex w-fit shrink-0 items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-lime text-forest">
            <Zap className="h-5 w-5 fill-current" />
          </span>
          <span className="text-lg font-extrabold tracking-[-0.04em] text-obsidian">
            GearUp
          </span>
        </Link>

        {/* Segmented pill navigation */}
        <div
          ref={navPillRef}
          className="relative hidden items-center justify-self-center gap-1 rounded-full bg-fog p-1 md:flex"
        >
          {pillStyle && (
            <motion.span
              data-modal-animate
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-1 left-0 rounded-full bg-lime"
              initial={false}
              animate={{ x: pillStyle.left, width: pillStyle.width }}
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : {
                      type: "spring",
                      stiffness: 320,
                      damping: 28,
                      mass: 0.9,
                    }
              }
            />
          )}
          {navLinks.map((link) => {
            const active = isActive(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                data-active={active}
                className={`relative z-10 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "text-forest"
                    : "text-foreground/70 hover:bg-linen hover:text-forest dark:hover:text-lime"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </div>

        {/* Actions */}
        <div className="hidden items-center justify-self-end gap-2 md:flex">
          {mounted && (
            <Button
              variant="ghost"
              size="icon-sm"
              className="text-muted-foreground hover:text-forest"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              aria-label="Toggle theme"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </Button>
          )}

          {user && (
            <span className="hidden rounded-full bg-secondary px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-secondary-foreground sm:inline-block">
              {user?.role || "CUSTOMER"}
            </span>
          )}

          {!user ? (
            <>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/login">Log in</Link>
              </Button>

              <Button variant="outline" size="sm" asChild>
                <Link href="/register">Sign up</Link>
              </Button>
            </>
          ) : (
            <DropdownMenu modal={false}>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="h-10 gap-2 rounded-full border border-border px-2 pr-3 focus-visible:ring-0"
                >
                  <span className="flex h-7 w-7 items-center justify-center overflow-hidden rounded-full bg-linen text-forest shrink-0">
                    {user?.profile?.profilePhoto ? (
                      <img
                        src={user?.profile?.profilePhoto}
                        alt={user?.name || "User Avatar"}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <span className="text-[11px] font-bold">
                        {getInitials(user?.name || "User")}
                      </span>
                    )}
                  </span>
                  <span className="max-w-[9rem] truncate text-sm font-semibold text-foreground">
                    {user?.name || "User"}
                  </span>
                </Button>
              </DropdownMenuTrigger>

              <DropdownMenuContent
                className="profile-menu w-60 rounded-xl border-border bg-popover p-1.5 text-popover-foreground shadow-xl"
                align="end"
              >
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-0.5 px-1 py-1">
                    <p className="text-sm font-semibold leading-none text-foreground">
                      {user?.name || "User"}
                    </p>

                    <p className="text-xs leading-none text-muted-foreground">
                      {user?.email || "user@example.com"}
                    </p>
                  </div>
                </DropdownMenuLabel>

                <DropdownMenuSeparator className="bg-border" />

                {isProvider && (
                  <DropdownMenuItem asChild>
                    <Link
                      href="/dashboard/provider"
                      className="cursor-pointer rounded-full px-3 py-2 text-sm font-medium"
                    >
                      <LayoutDashboard className="mr-2 h-4 w-4 text-muted-foreground" />
                      <span>Provider Dashboard</span>
                    </Link>
                  </DropdownMenuItem>
                )}

                {isCustomer && (
                  <DropdownMenuItem asChild>
                    <Link
                      href="/customer-cart"
                      className="cursor-pointer rounded-full px-3 py-2 text-sm font-medium"
                    >
                      <LayoutDashboard className="mr-2 h-4 w-4 text-muted-foreground" />
                      <span>My Cart</span>
                    </Link>
                  </DropdownMenuItem>
                )}

                {isAdmin && (
                  <DropdownMenuItem asChild>
                    <Link
                      href="/dashboard/admin"
                      className="cursor-pointer rounded-full px-3 py-2 text-sm font-medium"
                    >
                      <ShieldAlert className="mr-2 h-4 w-4 text-muted-foreground" />
                      <span>Admin Dashboard</span>
                    </Link>
                  </DropdownMenuItem>
                )}

                <DropdownMenuItem asChild>
                  <Link
                    href="/profile"
                    className="cursor-pointer rounded-full px-3 py-2 text-sm font-medium"
                  >
                    <User className="mr-2 h-4 w-4 text-muted-foreground" />
                    <span>Profile</span>
                  </Link>
                </DropdownMenuItem>

                <DropdownMenuItem asChild>
                  <Link
                    href="/setting"
                    className="cursor-pointer rounded-full px-3 py-2 text-sm font-medium"
                  >
                    <Settings className="mr-2 h-4 w-4 text-muted-foreground" />
                    <span>Settings</span>
                  </Link>
                </DropdownMenuItem>

                <DropdownMenuItem
                  className="cursor-pointer rounded-full px-3 py-2 text-sm font-medium"
                  onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                >
                  {mounted && (
                    <>
                      {theme === "dark" ? (
                        <Sun className="mr-2 h-4 w-4 text-muted-foreground" />
                      ) : (
                        <Moon className="mr-2 h-4 w-4 text-muted-foreground" />
                      )}

                      <span>
                        {theme === "dark" ? "Light Mode" : "Dark Mode"}
                      </span>
                    </>
                  )}
                </DropdownMenuItem>

                <DropdownMenuSeparator className="bg-border" />

                <DropdownMenuItem
                  className="cursor-pointer rounded-full px-3 py-2 text-sm font-medium text-destructive focus:bg-destructive/10 focus:text-destructive"
                  disabled={isPending}
                  onClick={handleLogout}
                >
                  <LogOut className="mr-2 h-4 w-4" />

                  <span>
                    {isPending ? "Logging out..." : "Log out"}
                  </span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>

        {/* Mobile menu button */}
        <div className="flex items-center md:hidden">
          <Button
            variant="ghost"
            size="icon"
            className="h-9 w-9 text-foreground"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </nav>

      {/* Mobile panel */}
      {isOpen && (
        <div className="md:hidden">
          <div className="mx-4 mb-4 space-y-4 rounded-2xl border border-border bg-card p-4 shadow-lg">
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => {
                const active = isActive(link.href);

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`rounded-full px-4 py-2.5 text-sm font-medium transition-colors ${
                      active
                        ? "bg-lime text-forest"
                        : "text-foreground/75 hover:bg-fog"
                    }`}
                    onClick={() => setIsOpen(false)}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </div>

            <div className="h-px bg-border" />

            {mounted && (
              <button
                className="flex w-full items-center rounded-full px-4 py-2.5 text-sm font-medium text-foreground/75 hover:bg-fog"
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              >
                {theme === "dark" ? (
                  <Sun className="mr-2 h-4 w-4" />
                ) : (
                  <Moon className="mr-2 h-4 w-4" />
                )}

                {theme === "dark" ? "Light Mode" : "Dark Mode"}
              </button>
            )}

            {user ? (
              <div className="space-y-2">
                <div className="flex items-center gap-3 rounded-2xl bg-fog px-3 py-2.5">
                  <span className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-linen text-forest">
                    {user?.profile?.profilePhoto ? (
                      <img
                        src={user?.profile?.profilePhoto}
                        alt={user?.name || "User Avatar"}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <span className="text-xs font-bold">
                        {getInitials(user?.name || "User")}
                      </span>
                    )}
                  </span>
                  <div className="flex flex-col text-left">
                    <span className="text-sm font-semibold text-foreground">
                      {user?.name || "User"}
                    </span>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                      {user?.role || "CUSTOMER"}
                    </span>
                  </div>
                </div>

                <div className="grid gap-2">
                  {isProvider && (
                    <Button asChild variant="outline" className="w-full justify-center">
                      <Link href="/dashboard/provider" onClick={() => setIsOpen(false)}>
                        Provider Dashboard
                      </Link>
                    </Button>
                  )}

                  {isCustomer && (
                    <Button asChild variant="outline" className="w-full justify-center">
                      <Link href="/customer-cart" onClick={() => setIsOpen(false)}>
                        My Cart
                      </Link>
                    </Button>
                  )}

                  {isAdmin && (
                    <Button asChild variant="outline" className="w-full justify-center">
                      <Link href="/dashboard/admin" onClick={() => setIsOpen(false)}>
                        Admin Dashboard
                      </Link>
                    </Button>
                  )}

                  <Button asChild variant="outline" className="w-full justify-center">
                    <Link href="/profile" onClick={() => setIsOpen(false)}>
                      My Profile
                    </Link>
                  </Button>

                  <Button asChild variant="outline" className="w-full justify-center">
                    <Link href="/setting" onClick={() => setIsOpen(false)}>
                      Settings
                    </Link>
                  </Button>

                  <button
                    disabled={isPending}
                    className="inline-flex items-center justify-center rounded-full bg-destructive px-4 py-2.5 text-sm font-semibold text-destructive-foreground transition-opacity hover:opacity-90 disabled:opacity-50"
                    onClick={() => {
                      setIsOpen(false);
                      handleLogout();
                    }}
                  >
                    {isPending ? "Logging out..." : "Log out"}
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid gap-2">
                <Button asChild variant="outline" className="w-full justify-center">
                  <Link href="/login" onClick={() => setIsOpen(false)}>
                    Log in
                  </Link>
                </Button>

                <Button asChild className="w-full justify-center">
                  <Link href="/register" onClick={() => setIsOpen(false)}>
                    Create account
                  </Link>
                </Button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
