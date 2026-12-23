"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import SpecularButton from "@/components/react-bits/SpecularButton";

const secondaryButton =
  "inline-flex h-11 items-center justify-center gap-2 rounded-full border border-forest/30 px-6 text-sm font-medium text-forest transition-all duration-300 hover:border-forest hover:bg-linen active:scale-[0.97]";

export default function HeroActions() {
  const router = useRouter();

  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <SpecularButton
        size="md"
        radius={999}
        tint="var(--forest)"
        tintOpacity={0.94}
        textColor="var(--background)"
        lineColor="var(--lime)"
        baseColor="var(--forest)"
        intensity={1}
        idleIntensity={0.4}
        shineSize={12}
        shineFade={36}
        thickness={1.3}
        glow={1}
        followMouse
        proximity={220}
        onClick={() => router.push("/gear-items")}
      >
        Browse the catalog
        <ArrowRight className="h-4 w-4" />
      </SpecularButton>
      <Link href="#services" className={secondaryButton}>
        Explore our services
      </Link>
    </div>
  );
}
