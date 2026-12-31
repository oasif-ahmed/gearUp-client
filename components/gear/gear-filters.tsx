"use client";

import { Search, SlidersHorizontal } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface CategoryOption {
  id: string;
  name: string;
}

interface GearFiltersProps {
  categories: CategoryOption[];
  initial?: {
    search?: string;
    category?: string;
  };
}

export default function GearFilters({
  categories,
  initial = {},
}: GearFiltersProps) {
  return (
    <form
      method="GET"
      action="/gear-items"
      className="flex flex-col gap-3 rounded-[10px] border border-border bg-card p-4 shadow-xs sm:flex-row sm:items-center"
    >
      <div className="relative flex-1">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          name="search"
          defaultValue={initial.search ?? ""}
          placeholder="Search gear by name, brand, or description"
          className="h-10 rounded-lg border-border bg-background pl-9 text-sm"
        />
      </div>

      <div className="flex items-center gap-2 sm:w-56">
        <SlidersHorizontal className="h-4 w-4 shrink-0 text-muted-foreground" />
        <select
          name="category"
          defaultValue={initial.category ?? ""}
          className="h-10 w-full rounded-lg border border-border bg-background px-3 text-sm text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <option value="">All categories</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
      </div>

      <Button
        type="submit"
        className="h-10 rounded-lg px-6 text-sm font-semibold sm:w-auto"
      >
        Search
      </Button>
    </form>
  );
}
