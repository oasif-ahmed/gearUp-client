import Link from "next/link";
import { Home, Search } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-[80vh] items-center justify-center px-6">
      <div className="w-full max-w-xl text-center">
        <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-fog py-1 pl-1 pr-3.5 text-xs font-semibold text-forest dark:text-lime">
          <span className="flex h-5 w-5 items-center justify-center rounded-[6px] bg-lime text-[10px] font-black text-forest">
            K
          </span>
          velocity
        </span>

        <h1 className="text-8xl font-extrabold tracking-[-0.05em] text-forest dark:text-lime sm:text-9xl">
          404
        </h1>

        <h2 className="mt-6 text-3xl leading-[1.05] text-foreground sm:text-4xl">
          Page not found
        </h2>

        <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
          The page you&apos;re looking for doesn&apos;t exist or may have been moved.
          Let&apos;s get you back to exploring Velocity.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90"
          >
            <Home size={18} />
            Back to home
          </Link>

          <Link
            href="/gear-items"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-medium text-foreground transition hover:bg-fog"
          >
            <Search size={18} />
            Explore gear
          </Link>
        </div>
      </div>
    </main>
  );
}
