import {
  Camera,
  Aperture,
  Radio,
  Mountain,
  Bike,
  Dumbbell,
  Compass,
  Package,
  type LucideIcon,
} from "lucide-react";

const brands = [
  { name: "Nike", Icon: Camera },
  { name: "Puma", Icon: Dumbbell },
  { name: "Sony", Icon: Aperture },
  { name: "Canon", Icon: Camera },
  { name: "DJI", Icon: Radio },
  { name: "The North Face", Icon: Mountain },
  { name: "Trek", Icon: Bike },
  { name: "Rogue", Icon: Dumbbell },
  { name: "Garmin", Icon: Compass },
  { name: "Pelican", Icon: Package },
];

function BrandItem({
  name,
  Icon,
}: {
  name: string;
  Icon: LucideIcon;
}) {
  return (
    <div className="flex shrink-0 items-center gap-2.5 px-4 text-foreground/55 transition-colors hover:text-foreground sm:px-6">
      <Icon className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={1.75} />
      <span className="whitespace-nowrap text-xl font-semibold tracking-[-0.03em] sm:text-2xl">
        {name}
      </span>
    </div>
  );
}

export default function BrandMarquee() {
  const items = [...brands, ...brands];

  return (
    <section className="overflow-hidden border-y border-border bg-background py-8">
      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-background to-transparent sm:w-28" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-background to-transparent sm:w-28" />

        <div className="marquee-track flex w-max items-center px-2">
          {items.map((brand, i) => (
            <BrandItem key={`${brand.name}-${i}`} name={brand.name} Icon={brand.Icon} />
          ))}
        </div>
      </div>
    </section>
  );
}
