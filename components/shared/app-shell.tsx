"use client";

import { usePathname } from "next/navigation";
import Navbar from "@/components/shared/navbar";
import Footer from "@/components/shared/footer";
import { Toaster } from "sonner";
import PageTransition from "@/components/shared/page-transition";
import type { RentalConfig } from "@/lib/rental.config";

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  profile?: {
    profilePhoto: string;
  };
}

const HIDE_CHROME_ROUTES = ["/login", "/register"];

const toasterProps = {
  position: "top-center" as const,
  closeButton: true,
  gap: 12,
  toastOptions: {
    duration: 3800,
    classNames: {
      toast: "app-toast",
      title: "app-toast-title",
      description: "app-toast-description",
      closeButton: "app-toast-close",
      actionButton: "app-toast-action",
      cancelButton: "app-toast-cancel",
    },
  },
};

export default function AppShell({
  children,
  user,
  platformConfig,
}: {
  children: React.ReactNode;
  user?: User | null;
  platformConfig?: RentalConfig;
}) {
  const pathname = usePathname();
  const hideChrome = HIDE_CHROME_ROUTES.includes(pathname);

  if (hideChrome) {
    return (
      <main className="min-h-screen">
        <PageTransition>{children}</PageTransition>
        <Toaster {...toasterProps} />
      </main>
    );
  }

  return (
    <>
      <Navbar user={user} platformConfig={platformConfig} />
      <main className="min-h-screen pb-16 md:pb-0">
        <PageTransition>{children}</PageTransition>
        <Toaster {...toasterProps} />
      </main>
      <Footer />
    </>
  );
}
