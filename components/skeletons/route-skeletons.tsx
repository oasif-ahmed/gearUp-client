import { Skeleton } from "@/components/ui/skeleton";

export function HomeRouteSkeleton() {
  return (
    <div className="min-h-screen bg-background">
      <section className="pt-10 sm:pt-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 text-center">
          <Skeleton className="mx-auto h-8 w-64 rounded-full bg-fog" />
          <Skeleton className="mx-auto mt-8 h-20 sm:h-28 w-[min(90%,700px)] bg-fog" />
          <Skeleton className="mx-auto mt-4 h-20 sm:h-28 w-[min(75%,560px)] bg-fog" />
          <Skeleton className="mx-auto mt-8 h-6 w-[min(90%,560px)] bg-fog" />
          <div className="mt-9 flex justify-center gap-3">
            <Skeleton className="h-12 w-44 rounded-full bg-fog" />
            <Skeleton className="h-12 w-36 rounded-full bg-fog" />
          </div>
          <div className="mt-14 rounded-[28px] bg-fog/60 p-8 sm:p-12">
            <div className="flex justify-between gap-6">
              <div className="space-y-3">
                <Skeleton className="h-3 w-36 bg-fog" />
                <Skeleton className="h-10 w-72 max-w-full bg-fog" />
                <Skeleton className="h-9 w-36 rounded-full bg-fog" />
              </div>
              <Skeleton className="hidden sm:block h-8 w-36 rounded-full bg-fog" />
            </div>
            <Skeleton className="mt-10 h-[260px] sm:h-[340px] w-full rounded-2xl bg-fog" />
          </div>
        </div>
      </section>
      <section className="mt-16 border-y border-border py-10">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-8">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="space-y-2">
              <Skeleton className="h-10 w-24 bg-fog" />
              <Skeleton className="h-3 w-32 bg-fog" />
            </div>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex justify-between items-end mb-10 gap-4">
          <div className="space-y-3">
            <Skeleton className="h-3 w-28 bg-fog" />
            <Skeleton className="h-10 w-64 bg-fog" />
          </div>
          <Skeleton className="h-4 w-32 bg-fog" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="border border-border bg-card p-4 space-y-4">
              <Skeleton className="aspect-[4/3] w-full bg-fog" />
              <Skeleton className="h-5 w-2/3 bg-fog" />
              <Skeleton className="h-4 w-full bg-fog" />
              <Skeleton className="h-4 w-1/2 bg-fog" />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export function GearListRouteSkeleton() {
  return (
    <div className="min-h-screen w-full bg-background">
      <div className="mx-auto max-w-6xl space-y-8 px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-5 border-b border-border pb-8 md:flex-row md:items-end">
          <div className="space-y-4">
            <Skeleton className="h-8 w-44 rounded-full bg-fog" />
            <Skeleton className="h-12 w-72 max-w-full bg-fog" />
            <Skeleton className="h-5 w-96 max-w-full bg-fog" />
          </div>
          <Skeleton className="h-11 w-52 rounded-full bg-fog" />
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <Skeleton className="h-11 flex-1 rounded-md bg-fog" />
          <Skeleton className="h-11 w-40 rounded-md bg-fog" />
          <Skeleton className="h-11 w-40 rounded-md bg-fog" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="border border-border bg-card p-4 space-y-4">
              <Skeleton className="aspect-[4/3] w-full bg-fog" />
              <Skeleton className="h-5 w-2/3 bg-fog" />
              <Skeleton className="h-4 w-full bg-fog" />
              <div className="flex justify-between pt-2">
                <Skeleton className="h-5 w-20 bg-fog" />
                <Skeleton className="h-9 w-24 rounded-full bg-fog" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function AuthRouteSkeleton() {
  return (
    <main className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-background">
      <div className="flex items-center justify-center bg-fog p-8 sm:p-12 lg:p-16">
        <div className="w-full max-w-md space-y-6">
          <div className="space-y-2">
            <Skeleton className="h-8 w-40 bg-fog" />
            <Skeleton className="h-4 w-64 bg-fog" />
          </div>
          <div className="space-y-4 rounded-xl border border-border bg-card p-6">
            <Skeleton className="h-4 w-20 bg-fog" />
            <Skeleton className="h-11 w-full bg-fog" />
            <Skeleton className="h-4 w-20 bg-fog" />
            <Skeleton className="h-11 w-full bg-fog" />
            <Skeleton className="h-11 w-full rounded-full bg-fog" />
            <Skeleton className="h-4 w-48 mx-auto bg-fog" />
          </div>
        </div>
      </div>
      <div className="hidden lg:flex flex-col justify-between bg-forest p-12 lg:p-16">
        <Skeleton className="h-8 w-56 rounded-full bg-white/10" />
        <div className="space-y-5 max-w-lg">
          <Skeleton className="h-14 w-full bg-white/10" />
          <Skeleton className="h-14 w-4/5 bg-white/10" />
          <Skeleton className="h-5 w-full bg-white/10" />
          <Skeleton className="h-5 w-3/4 bg-white/10" />
          <div className="flex gap-2 pt-2">
            <Skeleton className="h-8 w-28 rounded-full bg-white/10" />
            <Skeleton className="h-8 w-28 rounded-full bg-white/10" />
            <Skeleton className="h-8 w-28 rounded-full bg-white/10" />
          </div>
        </div>
        <div className="flex justify-between border-t border-white/10 pt-8">
          <Skeleton className="h-4 w-20 bg-white/10" />
          <Skeleton className="h-4 w-36 bg-white/10" />
        </div>
      </div>
    </main>
  );
}

export function AboutRouteSkeleton() {
  return (
    <div className="min-h-screen bg-background">
      <section className="border-b border-border">
        <div className="mx-auto max-w-6xl px-5 pb-16 pt-16 sm:px-8 sm:pt-20">
          <Skeleton className="h-8 w-40 rounded-full bg-fog" />
          <Skeleton className="mt-6 h-14 w-[min(100%,760px)] bg-fog" />
          <Skeleton className="mt-3 h-14 w-[min(80%,560px)] bg-fog" />
          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-12">
            <div className="md:col-span-7 space-y-3">
              <Skeleton className="h-5 w-full bg-fog" />
              <Skeleton className="h-5 w-full bg-fog" />
              <Skeleton className="h-5 w-5/6 bg-fog" />
            </div>
            <div className="md:col-span-5 rounded-[10px] bg-fog p-6 space-y-3">
              <Skeleton className="h-3 w-36 bg-fog" />
              <Skeleton className="h-4 w-full bg-fog" />
              <Skeleton className="h-4 w-full bg-fog" />
              <Skeleton className="h-4 w-2/3 bg-fog" />
            </div>
          </div>
        </div>
      </section>
      <section className="border-b border-border">
        <div className="mx-auto grid max-w-6xl grid-cols-2 md:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="border-b border-r border-border px-5 py-8 sm:px-8 space-y-2">
              <Skeleton className="h-10 w-20 bg-fog" />
              <Skeleton className="h-3 w-28 bg-fog" />
            </div>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 space-y-8">
        <Skeleton className="h-10 w-64 bg-fog" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="border border-border p-6 space-y-3">
              <Skeleton className="h-5 w-40 bg-fog" />
              <Skeleton className="h-4 w-full bg-fog" />
              <Skeleton className="h-4 w-5/6 bg-fog" />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export function FeaturesRouteSkeleton() {
  return (
    <div className="min-h-screen bg-background">
      <section className="border-b border-border">
        <div className="mx-auto max-w-6xl px-5 pb-16 pt-16 sm:px-8 sm:pt-20">
          <Skeleton className="h-8 w-44 rounded-full bg-fog" />
          <Skeleton className="mt-6 h-14 w-[min(100%,700px)] bg-fog" />
          <Skeleton className="mt-3 h-14 w-[min(70%,480px)] bg-fog" />
          <Skeleton className="mt-6 h-5 w-[min(100%,640px)] bg-fog" />
        </div>
      </section>
      {Array.from({ length: 2 }).map((_, s) => (
        <section key={s} className="border-b border-border">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <div className="mb-10 flex items-end justify-between gap-4 border-b border-border pb-6">
              <div className="space-y-3">
                <Skeleton className="h-9 w-72 bg-fog" />
                <Skeleton className="h-4 w-44 bg-fog" />
              </div>
              <Skeleton className="h-8 w-8 rounded-md bg-fog" />
            </div>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              {Array.from({ length: 2 }).map((_, c) => (
                <div key={c} className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Skeleton className="h-10 w-10 rounded-[8px] bg-fog" />
                      <Skeleton className="h-6 w-40 bg-fog" />
                    </div>
                    <Skeleton className="h-6 w-24 rounded-full bg-fog" />
                  </div>
                  <div className="rounded-[10px] border border-border overflow-hidden">
                    {Array.from({ length: 3 }).map((_, r) => (
                      <div key={r} className="p-5 border-b border-border last:border-b-0 space-y-2">
                        <Skeleton className="h-4 w-44 bg-fog" />
                        <Skeleton className="h-4 w-full bg-fog" />
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}

export function DashboardRouteSkeleton() {
  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-border pb-6">
          <div className="space-y-3">
            <Skeleton className="h-8 w-44 rounded-full bg-fog" />
            <Skeleton className="h-10 w-72 bg-fog" />
            <Skeleton className="h-4 w-96 max-w-full bg-fog" />
          </div>
          <Skeleton className="h-10 w-36 rounded-full bg-fog" />
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="rounded-xl border border-border bg-card p-5 space-y-3">
              <Skeleton className="h-4 w-24 bg-fog" />
              <Skeleton className="h-8 w-20 bg-fog" />
              <Skeleton className="h-3 w-32 bg-fog" />
            </div>
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-3 rounded-xl border border-border bg-card p-4 space-y-2">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="h-10 w-full rounded-md bg-fog" />
            ))}
          </div>
          <div className="lg:col-span-9 rounded-xl border border-border bg-card p-5 space-y-4">
            <div className="flex justify-between items-center">
              <Skeleton className="h-6 w-40 bg-fog" />
              <Skeleton className="h-9 w-32 bg-fog" />
            </div>
            <div className="space-y-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="grid grid-cols-4 gap-4 items-center border-b border-border pb-3">
                  <Skeleton className="h-4 w-full bg-fog" />
                  <Skeleton className="h-4 w-full bg-fog" />
                  <Skeleton className="h-4 w-full bg-fog" />
                  <Skeleton className="h-8 w-20 ml-auto bg-fog" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function CartRouteSkeleton() {
  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div className="space-y-3 border-b border-border pb-6">
          <Skeleton className="h-8 w-36 rounded-full bg-fog" />
          <Skeleton className="h-10 w-64 bg-fog" />
          <Skeleton className="h-4 w-80 max-w-full bg-fog" />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 space-y-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="rounded-xl border border-border bg-card p-5 flex gap-4">
                <Skeleton className="h-24 w-24 rounded-md bg-fog shrink-0" />
                <div className="flex-1 space-y-3">
                  <Skeleton className="h-5 w-1/2 bg-fog" />
                  <Skeleton className="h-4 w-1/3 bg-fog" />
                  <div className="flex justify-between">
                    <Skeleton className="h-4 w-24 bg-fog" />
                    <Skeleton className="h-8 w-24 bg-fog" />
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="lg:col-span-4 rounded-xl border border-border bg-card p-6 space-y-4 h-fit">
            <Skeleton className="h-6 w-32 bg-fog" />
            <Skeleton className="h-4 w-full bg-fog" />
            <Skeleton className="h-4 w-full bg-fog" />
            <Skeleton className="h-4 w-2/3 bg-fog" />
            <div className="border-t border-border pt-4 space-y-3">
              <Skeleton className="h-6 w-full bg-fog" />
              <Skeleton className="h-11 w-full rounded-full bg-fog" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProfileRouteSkeleton() {
  return (
    <div className="container mx-auto py-10 px-4">
      <div className="mx-auto max-w-4xl space-y-6">
        <div className="rounded-xl border border-border bg-card p-6 sm:p-8 flex flex-col sm:flex-row gap-6 items-start">
          <Skeleton className="h-24 w-24 rounded-full bg-fog shrink-0" />
          <div className="flex-1 space-y-3 w-full">
            <Skeleton className="h-8 w-56 bg-fog" />
            <Skeleton className="h-4 w-72 max-w-full bg-fog" />
            <div className="flex gap-2 pt-2">
              <Skeleton className="h-8 w-24 rounded-full bg-fog" />
              <Skeleton className="h-8 w-24 rounded-full bg-fog" />
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="rounded-xl border border-border bg-card p-6 space-y-4">
              <Skeleton className="h-6 w-40 bg-fog" />
              {Array.from({ length: 4 }).map((_, j) => (
                <div key={j} className="space-y-2">
                  <Skeleton className="h-3 w-24 bg-fog" />
                  <Skeleton className="h-10 w-full bg-fog" />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function SettingsRouteSkeleton() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <div className="mb-10 space-y-3">
        <Skeleton className="h-8 w-32 rounded-full bg-fog" />
        <Skeleton className="h-12 w-72 bg-fog" />
        <Skeleton className="h-5 w-96 max-w-full bg-fog" />
      </div>
      <div className="grid gap-8">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="rounded-xl border border-border bg-card p-6 space-y-4">
            <Skeleton className="h-6 w-40 bg-fog" />
            <Skeleton className="h-4 w-72 max-w-full bg-fog" />
            <div className="flex gap-3 pt-2">
              <Skeleton className="h-10 w-28 rounded-md bg-fog" />
              <Skeleton className="h-10 w-28 rounded-md bg-fog" />
              <Skeleton className="h-10 w-28 rounded-md bg-fog" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function PaymentRouteSkeleton() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-lg rounded-2xl border border-border bg-card p-8 sm:p-10 space-y-6 text-center">
        <Skeleton className="mx-auto h-16 w-16 rounded-full bg-fog" />
        <Skeleton className="mx-auto h-9 w-64 bg-fog" />
        <Skeleton className="mx-auto h-4 w-full bg-fog" />
        <Skeleton className="mx-auto h-4 w-4/5 bg-fog" />
        <div className="rounded-xl bg-fog p-5 space-y-3 text-left">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="flex justify-between">
              <Skeleton className="h-4 w-24 bg-background" />
              <Skeleton className="h-4 w-32 bg-background" />
            </div>
          ))}
        </div>
        <div className="flex gap-3 justify-center pt-2">
          <Skeleton className="h-11 w-36 rounded-full bg-fog" />
          <Skeleton className="h-11 w-36 rounded-full bg-fog" />
        </div>
      </div>
    </div>
  );
}

export function SimpleCenteredRouteSkeleton() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-6">
      <div className="w-full max-w-md space-y-4 text-center">
        <Skeleton className="mx-auto h-20 w-20 rounded-full bg-fog" />
        <Skeleton className="mx-auto h-10 w-56 bg-fog" />
        <Skeleton className="mx-auto h-4 w-full bg-fog" />
        <Skeleton className="mx-auto h-4 w-3/4 bg-fog" />
        <div className="flex justify-center gap-3 pt-4">
          <Skeleton className="h-11 w-32 rounded-full bg-fog" />
          <Skeleton className="h-11 w-32 rounded-full bg-fog" />
        </div>
      </div>
    </div>
  );
}

export function GenericRouteSkeleton() {
  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 space-y-6">
        <Skeleton className="h-10 w-64 bg-fog" />
        <Skeleton className="h-5 w-96 max-w-full bg-fog" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 pt-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="rounded-xl border border-border bg-card p-5 space-y-3">
              <Skeleton className="h-40 w-full bg-fog" />
              <Skeleton className="h-5 w-2/3 bg-fog" />
              <Skeleton className="h-4 w-full bg-fog" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
