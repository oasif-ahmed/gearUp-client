"use client";

import { usePathname } from "next/navigation";
import Navbar from "@/components/shared/navbar";
import Footer from "@/components/shared/footer";
import { Toaster } from "sonner";
import PageTransition from "@/components/shared/page-transition";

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

export default function AppShell({
  children,
  user,
}: {
  children: React.ReactNode;
  user?: User | null;
}) {
  const pathname = usePathname();
  const hideChrome = HIDE_CHROME_ROUTES.includes(pathname);

  if (hideChrome) {
    return (
      <main className="min-h-screen">
        <PageTransition>{children}</PageTransition>
        <Toaster richColors position="top-center" />
      </main>
    );
  }

  return (
    <>
      <Navbar user={user} />
      <main className="min-h-screen pb-16 md:pb-0">
        <PageTransition>{children}</PageTransition>
        <Toaster richColors position="top-center" />
      </main>
      <Footer />
    </>
  );
}
