import { getAllGearItems, getGearCategories } from "@/services/gear-item.service";
import { getMe } from "@/services/getMe";
import GearItemCard from "@/components/gear/gearItemCard";
import GearFilters from "@/components/gear/gear-filters";
import Link from "next/link";
import { Package, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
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

  const searchParam = paramValue(resolvedSearchParams, "search");
  const searchQuery = searchParam.toLowerCase();
  const categoryFilter = paramValue(resolvedSearchParams, "category");

  let gearItems = [];
  let categories: any[] = [];
  let currentUser: any = null;

  try {
    const [response, categoryResponse, me] = await Promise.all([
      getAllGearItems(),
      getGearCategories(),
      getMe(),
    ]);
    gearItems = response?.data?.gearItems || [];
    categories = Array.isArray(categoryResponse) ? categoryResponse : [];
    currentUser = me;
  } catch (err) {
    console.error("Failed to fetch gear items", err);
  }

  const isProvider = currentUser?.role === "PROVIDER";
  const providerId = currentUser?.id;
  const visibleGearItems =
    isProvider && providerId
      ? gearItems.filter((item: any) => item?.providerId === providerId)
      : gearItems;

  const categoryNames = Array.from(
    new Set(
      [
        ...categories.map((category: any) => category?.name),
        ...visibleGearItems.map((item: any) =>
          typeof item.category === "object"
            ? item.category?.name
            : item.category,
        ),
      ].filter(Boolean),
    ),
  ).sort((a: any, b: any) => String(a).localeCompare(String(b)));

  // Simple, URL-backed filtering: keyword + category.
  const filteredItems = visibleGearItems.filter((item: any) => {
    const itemCategory =
      typeof item.category === "object" ? item.category?.name : item.category;

    const matchesSearch =
      !searchQuery ||
      item.name?.toLowerCase().includes(searchQuery) ||
      item.description?.toLowerCase().includes(searchQuery) ||
      String(itemCategory || "").toLowerCase().includes(searchQuery) ||
      String(item.brand || "").toLowerCase().includes(searchQuery);

    const matchesCategory =
      !categoryFilter ||
      String(itemCategory || "").toLowerCase() === categoryFilter.toLowerCase();

    return matchesSearch && matchesCategory;
  });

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
          key={`${searchParam}-${categoryFilter}`}
          categories={categoryNames as string[]}
          initial={{
            search: searchParam,
            category: categoryFilter,
          }}
        />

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
              We couldn&apos;t find any items matching your search. Try another
              keyword or category.
            </p>

            <div className="pt-2">
              <Button asChild className="h-10 px-5 text-sm font-semibold">
                <Link href="/gear-items">Clear search</Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
