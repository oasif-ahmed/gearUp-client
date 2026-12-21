"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface GearFiltersProps {
  categories: string[];
  brands: string[];
  conditions: string[];
  initial?: {
    search?: string;
    category?: string;
    brand?: string;
    condition?: string;
    status?: string;
    sort?: string;
  };
}

const ALL = "ALL";

export default function GearFilters({
  categories,
  brands,
  conditions,
  initial = {},
}: GearFiltersProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [search, setSearch] = useState(initial.search || "");
  const [category, setCategory] = useState(initial.category || ALL);
  const [brand, setBrand] = useState(initial.brand || ALL);
  const [condition, setCondition] = useState(initial.condition || ALL);
  const [status, setStatus] = useState(initial.status || "ALL");
  const [sort, setSort] = useState(initial.sort || "default");

  useEffect(() => {
    setSearch(initial.search || "");
    setCategory(initial.category || ALL);
    setBrand(initial.brand || ALL);
    setCondition(initial.condition || ALL);
    setStatus(initial.status || "ALL");
    setSort(initial.sort || "default");
  }, [
    initial.search,
    initial.category,
    initial.brand,
    initial.condition,
    initial.status,
    initial.sort,
  ]);

  const activeCount = [
    search,
    category !== ALL ? category : "",
    brand !== ALL ? brand : "",
    condition !== ALL ? condition : "",
    status !== ALL ? status : "",
    sort !== "default" ? sort : "",
  ].filter(Boolean).length;

  const applyFilters = () => {
    const params = new URLSearchParams(searchParams.toString());

    const setParam = (key: string, value: string, fallback: string) => {
      if (value && value !== fallback) params.set(key, value);
      else params.delete(key);
    };

    setParam("search", search.trim(), "");
    setParam("category", category, ALL);
    setParam("brand", brand, ALL);
    setParam("condition", condition, ALL);
    setParam("status", status, "ALL");
    setParam("sort", sort, "default");

    const query = params.toString();
    router.push(query ? `/gear-items?${query}` : "/gear-items");
  };

  const clearFilters = () => router.push("/gear-items");

  return (
    <div className="rounded-[10px] border border-border bg-card p-4 shadow-xs">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
          <SlidersHorizontal className="h-4 w-4 text-primary" />
          Filter inventory
          {activeCount > 0 && (
            <span className="rounded-full bg-primary px-2 py-0.5 text-[10px] font-semibold text-primary-foreground">
              {activeCount}
            </span>
          )}
        </div>
        {activeCount > 0 && (
          <Button
            variant="ghost"
            size="sm"
            onClick={clearFilters}
            className="h-8 gap-1 text-xs text-muted-foreground"
          >
            <X className="h-3.5 w-3.5" />
            Clear all
          </Button>
        )}
      </div>

      <form
        onSubmit={(event) => {
          event.preventDefault();
          applyFilters();
        }}
        className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3"
      >
        <div className="relative sm:col-span-2 lg:col-span-3">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            name="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by name, brand, or description"
            className="h-10 rounded-none border-border bg-background pl-9 text-sm"
          />
        </div>

        <Select value={category} onValueChange={setCategory}>
          <SelectTrigger className="rounded-none border-border bg-background text-xs">
            <SelectValue placeholder="All categories" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL}>All categories</SelectItem>
            {categories.map((name) => (
              <SelectItem key={name} value={name}>
                {name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={brand} onValueChange={setBrand}>
          <SelectTrigger className="rounded-none border-border bg-background text-xs">
            <SelectValue placeholder="All brands" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL}>All brands</SelectItem>
            {brands.map((name) => (
              <SelectItem key={name} value={name}>
                {name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={condition} onValueChange={setCondition}>
          <SelectTrigger className="rounded-none border-border bg-background text-xs">
            <SelectValue placeholder="All conditions" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL}>All conditions</SelectItem>
            {conditions.map((name) => (
              <SelectItem key={name} value={name}>
                {name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={status} onValueChange={setStatus}>
          <SelectTrigger className="rounded-none border-border bg-background text-xs">
            <SelectValue placeholder="Availability" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="ALL">Any availability</SelectItem>
            <SelectItem value="AVAILABLE">Available now</SelectItem>
            <SelectItem value="RENTED">Currently unavailable</SelectItem>
          </SelectContent>
        </Select>

        <Select value={sort} onValueChange={setSort}>
          <SelectTrigger className="rounded-none border-border bg-background text-xs">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="default">Featured</SelectItem>
            <SelectItem value="price-low">Price: low to high</SelectItem>
            <SelectItem value="price-high">Price: high to low</SelectItem>
            <SelectItem value="newest">Newest first</SelectItem>
            <SelectItem value="name">Name: A to Z</SelectItem>
          </SelectContent>
        </Select>

        <Button
          type="submit"
          className="h-10 rounded-none bg-primary text-xs font-semibold uppercase tracking-wider text-primary-foreground"
        >
          Apply filters
        </Button>
      </form>
    </div>
  );
}
