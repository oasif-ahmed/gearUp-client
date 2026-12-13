import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft, Layers, ShieldCheck, MessageSquare } from "lucide-react";

export default function GearItemDetailsLoading() {
  return (
    <div className="min-h-screen bg-background text-foreground py-10 text-xs transition-colors duration-300">
      
      {/* Navigation Header Skeleton */}
      <div className="max-w-6xl mx-auto px-4 mb-8">
        <div className="flex items-center justify-between border-b border-border pb-4">
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <ArrowLeft className="h-3.5 w-3.5" />
            <Skeleton className="h-4 w-32 bg-fog" />
          </div>
          <Skeleton className="h-4 w-24 bg-fog" />
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 space-y-8">
        
        {/* Hero Section Grid Skeleton */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Media Showcase Skeleton */}
          <div className="lg:col-span-7 flex flex-col justify-between bg-card border border-border p-6 shadow-sm">
            <div className="relative w-full flex-1 min-h-[380px] overflow-hidden bg-fog mb-4 border border-border p-4 flex flex-col justify-between">
              <div className="flex gap-2">
                <Skeleton className="h-5 w-20 bg-fog" />
                <Skeleton className="h-5 w-24 bg-fog" />
              </div>
              <Skeleton className="w-full h-48 bg-fog" />
            </div>

            {/* Thumbnail row */}
            <div className="flex gap-3 pt-2 border-t border-border">
              {Array.from({ length: 4 }).map((_, i) => (
                <Skeleton key={i} className="w-16 h-16 bg-fog shrink-0" />
              ))}
            </div>
          </div>

          {/* Invoice Summary & Cart Action Skeleton */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-card border border-border p-8 shadow-sm space-y-6">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Skeleton className="h-3 w-20 bg-fog" />
                <Skeleton className="h-3 w-3 bg-fog" />
                <Skeleton className="h-3 w-24 bg-fog" />
              </div>
              <Skeleton className="h-8 w-3/4 bg-fog" />
              <div className="space-y-1.5 pt-2 border-b border-border pb-6">
                <Skeleton className="h-3 w-full bg-fog" />
                <Skeleton className="h-3 w-5/6 bg-fog" />
              </div>
            </div>

            {/* Price Box */}
            <div className="space-y-3 bg-fog p-4 border border-border">
              <div className="flex justify-between items-center">
                <Skeleton className="h-3 w-28 bg-fog" />
                <Skeleton className="h-5 w-20 bg-fog" />
              </div>
              <div className="flex justify-between items-center">
                <Skeleton className="h-3 w-36 bg-fog" />
                <Skeleton className="h-3 w-16 bg-fog" />
              </div>
            </div>

            {/* Action button */}
            <div className="space-y-2 pt-2">
              <Skeleton className="h-11 w-full bg-fog" />
              <Skeleton className="h-3 w-48 mx-auto bg-fog" />
            </div>
          </div>
        </div>

        {/* Technical Specs & Safeguards Skeletons */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-4">
          <div className="md:col-span-7 bg-card border border-border p-8 shadow-sm space-y-4">
            <div className="flex items-center gap-2 border-b border-border pb-3">
              <Layers className="h-4 w-4 text-forest dark:text-lime" />
              <Skeleton className="h-4 w-44 bg-fog" />
            </div>
            <div className="space-y-3">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="flex justify-between py-2 border-b border-border">
                  <Skeleton className="h-3 w-28 bg-fog" />
                  <Skeleton className="h-3 w-32 bg-fog" />
                </div>
              ))}
            </div>
          </div>

          <div className="md:col-span-5 bg-card border border-border p-8 shadow-sm space-y-4">
            <div className="flex items-center gap-2 border-b border-border pb-3">
              <ShieldCheck className="h-4 w-4 text-forest dark:text-lime" />
              <Skeleton className="h-4 w-40 bg-fog" />
            </div>
            <div className="space-y-4 pt-1">
              {Array.from({ length: 2 }).map((_, i) => (
                <div key={i} className="space-y-1">
                  <Skeleton className="h-3 w-32 bg-fog" />
                  <Skeleton className="h-3 w-full bg-fog" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Reviews Section Skeleton */}
        <div className="bg-card border border-border p-8 shadow-sm space-y-6">
          <div className="border-b border-border pb-4 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <MessageSquare className="h-4 w-4 text-forest dark:text-lime" />
              <Skeleton className="h-4 w-48 bg-fog" />
            </div>
          </div>

          {/* Form Skeleton */}
          <div className="bg-fog p-6 border border-border space-y-4">
            <Skeleton className="h-4 w-36 bg-fog" />
            <Skeleton className="h-9 w-40 bg-fog" />
            <Skeleton className="h-20 w-full bg-fog" />
            <Skeleton className="h-9 w-32 bg-fog" />
          </div>

          {/* Review items list skeleton */}
          <div className="space-y-4">
            {Array.from({ length: 2 }).map((_, i) => (
              <div key={i} className="border border-border p-4 bg-fog space-y-2">
                <div className="flex justify-between">
                  <Skeleton className="h-3 w-32 bg-fog" />
                  <Skeleton className="h-3 w-16 bg-fog" />
                </div>
                <Skeleton className="h-3 w-full bg-fog" />
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}