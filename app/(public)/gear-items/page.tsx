import { getAllGearItems, getGearCategories } from "@/services/gear-item.service";
import GearItemCard from "@/components/gear/gearItemCard";
import GearFilters from "@/components/gear/gear-filters";
import Link from "next/link";
import { Package, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

const paramValue = (
  params: { [key: string]: string | string[] | undefined },
  key: string,
) => (typeof params[key] === "string" ? (params[key] as string) : "");

export default async function GearItemsPage({
  searchParams,
}: {
  searchParams: Promise<{
    [key: string]: string | string[] | undefined;
  }>;
}) {
  const resolvedSearchParams = await searchParams;

  const searchQuery = paramValue(resolvedSearchParams, "search").toLowerCase();
  const categoryFilter = paramValue(resolvedSearchParams, "category");
  const brandFilter = paramValue(resolvedSearchParams, "brand");
  const conditionFilter = paramValue(resolvedSearchParams, "condition");
  const statusFilter = paramValue(resolvedSearchParams, "status") || "ALL";
  const sortBy = paramValue(resolvedSearchParams, "sort") || "default";

  let gearItems = [];
  let categories: any[] = [];

  try {
    const [response, categoryResponse] = await Promise.all([
      getAllGearItems(),
      getGearCategories(),
    ]);
    gearItems = response?.data?.gearItems || [];
    categories = Array.isArray(categoryResponse) ? categoryResponse : [];
  } catch (err) {
    console.error("Failed to fetch gear items", err);
  }

  const categoryNames = Array.from(
    new Set(
      [
        ...categories.map((category: any) => category?.name),
        ...gearItems.map((item: any) =>
          typeof item.category === "object"
            ? item.category?.name
            : item.category,
        ),
      ].filter(Boolean),
    ),
  ).sort((a: any, b: any) => String(a).localeCompare(String(b)));

  const brandNames = Array.from(
    new Set(gearItems.map((item: any) => item.brand).filter(Boolean)),
  ).sort((a: any, b: any) => String(a).localeCompare(String(b)));

  const conditionNames = Array.from(
    new Set(
      gearItems
        .map((item: any) => item.condition)
        .filter(Boolean)
        .map((condition: string) =>
          condition.charAt(0).toUpperCase() + condition.slice(1).toLowerCase(),
        ),
    ),
  ).sort((a: any, b: any) => String(a).localeCompare(String(b)));

  // Filtering Logic
  let filteredItems = gearItems.filter((item: any) => {
    const itemCategory =
      typeof item.category === "object" ? item.category?.name : item.category;

    const matchesSearch =
      !searchQuery ||
      item.name?.toLowerCase().includes(searchQuery) ||
      item.description?.toLowerCase().includes(searchQuery) ||
      String(itemCategory || "").toLowerCase().includes(searchQuery) ||
      String(item.brand || "").toLowerCase().includes(searchQuery) ||
      item.location?.toLowerCase().includes(searchQuery);

    const matchesCategory =
      !categoryFilter ||
      String(itemCategory || "").toLowerCase() === categoryFilter.toLowerCase();

    const matchesBrand =
      !brandFilter ||
      String(item.brand || "").toLowerCase() === brandFilter.toLowerCase();

    const matchesCondition =
      !conditionFilter ||
      String(item.condition || "").toLowerCase() === conditionFilter.toLowerCase();

    const matchesStatus =
      statusFilter === "ALL" ||
      (statusFilter === "AVAILABLE" && item.isAvailable) ||
      (statusFilter === "RENTED" && !item.isAvailable);

    return (
      matchesSearch &&
      matchesCategory &&
      matchesBrand &&
      matchesCondition &&
      matchesStatus
    );
  });

  // Sorting Logic
  if (sortBy === "price-low") {
    filteredItems.sort(
      (a: any, b: any) =>
        Number(a.pricePerDay || 0) - Number(b.pricePerDay || 0),
    );
  } else if (sortBy === "price-high") {
    filteredItems.sort(
      (a: any, b: any) =>
        Number(b.pricePerDay || 0) - Number(a.pricePerDay || 0),
    );
  } else if (sortBy === "newest") {
    filteredItems.sort(
      (a: any, b: any) =>
        new Date(b.createdAt || 0).getTime() -
        new Date(a.createdAt || 0).getTime(),
    );
  } else if (sortBy === "name") {
    filteredItems.sort((a: any, b: any) =>
      String(a.name || "").localeCompare(String(b.name || "")),
    );
  }

  const activeLabels = [
    searchQuery ? `Keyword: “${searchQuery}”` : "",
    categoryFilter ? `Category: ${categoryFilter}` : "",
    brandFilter ? `Brand: ${brandFilter}` : "",
    conditionFilter ? `Condition: ${conditionFilter}` : "",
    statusFilter !== "ALL" ? `Status: ${statusFilter}` : "",
    sortBy !== "default" ? `Sort: ${sortBy}` : "",
  ].filter(Boolean);

  return (
    <div className="min-h-screen w-full bg-background text-foreground selection:bg-lime selection:text-forest">
      <div className="mx-auto max-w-6xl space-y-8 px-4 py-12 sm:px-6 lg:px-8">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link href="/">Home</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Gear Items</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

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

        <GearFilters
          categories={categoryNames as string[]}
          brands={brandNames as string[]}
          conditions={conditionNames as string[]}
          initial={{
            search: searchQuery,
            category: categoryFilter,
            brand: brandFilter,
            condition: conditionFilter,
            status: statusFilter,
            sort: sortBy,
          }}
        />

        {/* Active Filter Badges */}
        {activeLabels.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 pt-1 text-xs text-muted-foreground">
            <span className="text-[10px] font-semibold uppercase tracking-[0.12em]">
              Active
            </span>

            {activeLabels.map((label) => (
              <Badge
                key={label}
                variant="outline"
                className="bg-card text-[10px] font-medium"
              >
                {label}
              </Badge>
            ))}

            <Link
              href="/gear-items"
              className="ml-1 text-[11px] font-medium text-forest underline underline-offset-4"
            >
              Clear filters
            </Link>
          </div>
        )}

        {/* Gear Grid Results */}
        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 pt-2 md:grid-cols-2 lg:grid-cols-3">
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
              <Package className="h-6 w-6 text-forest" />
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
