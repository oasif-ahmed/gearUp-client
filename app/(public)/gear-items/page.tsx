import { getAllGearItems } from "@/services/gear-item.service";
import GearItemCard from "@/components/gear/gearItemCard";
import GearSearchBar from "@/components/gear/gearSearchBar";
import Link from "next/link";
import { Package, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default async function GearItemsPage({
  searchParams,
}: {
  searchParams: Promise<{
    [key: string]: string | string[] | undefined;
  }>;
}) {
  const resolvedSearchParams = await searchParams;

  const searchQuery =
    typeof resolvedSearchParams.search === "string"
      ? resolvedSearchParams.search.toLowerCase()
      : "";

  const statusFilter =
    typeof resolvedSearchParams.status === "string"
      ? resolvedSearchParams.status
      : "ALL";

  const sortBy =
    typeof resolvedSearchParams.sort === "string"
      ? resolvedSearchParams.sort
      : "default";

  let gearItems = [];

  try {
    const response = await getAllGearItems();
    gearItems = response?.data?.gearItems || [];
  } catch (err) {
    console.error("Failed to fetch gear items", err);
  }

  // Filtering Logic
  let filteredItems = gearItems.filter((item: any) => {
    const matchesSearch =
      !searchQuery ||
      item.name?.toLowerCase().includes(searchQuery) ||
      item.description?.toLowerCase().includes(searchQuery) ||
      item.category?.toLowerCase().includes(searchQuery) ||
      item.location?.toLowerCase().includes(searchQuery);

    const matchesStatus =
      statusFilter === "ALL" ||
      (statusFilter === "AVAILABLE" && item.isAvailable) ||
      (statusFilter === "RENTED" && !item.isAvailable);

    return matchesSearch && matchesStatus;
  });

  // Sorting Logic
  if (sortBy === "price-low") {
    filteredItems.sort(
      (a: any, b: any) =>
        (a.pricePerDay || 0) - (b.pricePerDay || 0)
    );
  } else if (sortBy === "price-high") {
    filteredItems.sort(
      (a: any, b: any) =>
        (b.pricePerDay || 0) - (a.pricePerDay || 0)
    );
  } else if (sortBy === "newest") {
    filteredItems.sort(
      (a: any, b: any) =>
        new Date(b.createdAt || 0).getTime() -
        new Date(a.createdAt || 0).getTime()
    );
  }

  return (
    <div className="min-h-screen w-full bg-background text-foreground selection:bg-lime selection:text-forest">
      <div className="mx-auto max-w-6xl space-y-8 px-4 py-12 sm:px-6 lg:px-8">

        {/* Header Title Section */}
        <div className="flex flex-col justify-between gap-5 border-b border-border pb-8 md:flex-row md:items-end">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-fog px-3.5 py-1.5 text-xs font-semibold text-forest">
              <Sparkles className="h-3.5 w-3.5" />
              Inventory directory
            </div>

            <h1 className="text-4xl leading-[0.98] sm:text-5xl">
              Available gear items
            </h1>
          </div>

          <div className="flex w-fit items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-xs font-medium text-muted-foreground">
            <Package className="h-3.5 w-3.5 text-primary" />
            <strong className="text-foreground">{filteredItems.length}</strong>
            items listed
          </div>
        </div>

        {/* Expandable Search Bar */}
        <div className="flex justify-end">
          <GearSearchBar defaultValue={searchQuery} />
        </div>

        {/* Active Filter Badges */}
        {(searchQuery || statusFilter !== "ALL") && (
          <div className="flex flex-wrap items-center gap-2 pt-1 text-xs text-muted-foreground">
            <span className="text-[10px] font-semibold uppercase tracking-[0.12em]">
              Active
            </span>

            {searchQuery && (
              <Badge
                variant="outline"
                className="bg-card text-[10px] font-medium"
              >
                Keyword: &ldquo;{searchQuery}&rdquo;
              </Badge>
            )}

            {statusFilter !== "ALL" && (
              <Badge
                variant="outline"
                className="bg-card text-[10px] font-medium"
              >
                Status: {statusFilter}
              </Badge>
            )}

            <Link
              href="/gear-items"
              className="ml-1 text-[11px] font-medium text-forest underline underline-offset-4 dark:text-lime"
            >
              Clear filters
            </Link>
          </div>
        )}

        {/* Gear Grid Results */}
        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-2">
            {filteredItems.map((item: any) => (
              <Link
                href={`/gear-items/${item.id}`}
                key={item.id}
                className="group block h-full"
              >
                {/* Only the GearItemCard - no extra white wrapper */}
                <GearItemCard {...item} />
              </Link>
            ))}
          </div>
        ) : (
          <div className="space-y-4 rounded-[10px] border border-border bg-card p-16 text-center">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-fog">
              <Package className="h-6 w-6 text-forest dark:text-lime" />
            </span>

            <h3 className="text-lg text-foreground">No equipment found</h3>

            <p className="mx-auto max-w-sm text-sm leading-relaxed text-muted-foreground">
              We couldn&apos;t find any items matching your search. Try
              adjusting your keywords or filters.
            </p>

            <div className="pt-2">
              <Button asChild className="h-10 px-5 text-sm font-semibold">
                <Link href="/gear-items">Reset all filters</Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}