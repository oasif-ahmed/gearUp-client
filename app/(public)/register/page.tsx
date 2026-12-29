import { RegisterForm } from "@/components/register-form";
import { rentalConfig } from "@/lib/rental.config";

export default function RegisterPage() {
  return (
    <main className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-background">
      {/* Left Column: Login Form */}
      <div className="flex items-center justify-center bg-fog p-8 sm:p-12 lg:p-16">
        <div className="w-full max-w-md">
          <RegisterForm></RegisterForm>
        </div>
      </div>

      {/* Right Column: Editorial Brand Panel */}
      <div className="hidden lg:flex flex-col justify-between bg-forest p-12 text-white lg:p-16">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold text-lime">
            <span className="h-1.5 w-1.5 rounded-full bg-lime" />
            {rentalConfig.brand.name} Rental Platform
          </span>
        </div>

        <div className="max-w-lg space-y-6">
          <h1 className="text-4xl leading-[1.02] text-lime lg:text-5xl">
            Precision equipment for uncompromising creators.
          </h1>
          <p className="text-base leading-relaxed text-white/65">
            Access professional-grade cinematography, audio, and studio production assets on-demand. Curated for performance, engineered for reliability.
          </p>
          <div className="flex flex-wrap gap-2 pt-2 text-xs font-medium text-white/70">
            <span className="rounded-full border border-white/15 px-3 py-1.5">Verified inventory</span>
            <span className="rounded-full border border-white/15 px-3 py-1.5">Secure checkout</span>
            <span className="rounded-full border border-white/15 px-3 py-1.5">Same-day pickup</span>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-white/10 pt-8 text-xs text-white/55">
          <span>Est. 2026</span>
          <span>Secure authentication</span>
        </div>
      </div>
    </main>
  );
}