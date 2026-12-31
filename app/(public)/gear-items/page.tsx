import { getBackendUrl } from "@/lib/backend-url";
import { cookies } from "next/headers";
import { getGearCategories } from "@/services/gear-item.service";
import { getMe } from "@/services/getMe";
import { getActivePlatformConfig } from "@/lib/get-platform-config";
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

async function getProviderGearItems() {
  const token = (await cookies()).get("accessToken")?.value;
  if (!token) return [];

  try {
    const res = await fetch(`${getBackendUrl()}/api/provider/gear`, {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
    });
    if (!res.ok) return [];
    const json = await res.json();
    return json?.data?.gearItems || [];
  } catch {
    return [];
  }
}

async function getAllGearItems() {
  try {
    const res = await fetch(`${getBackendUrl()}/api/gear`, { cache: "no-store" });
    if (!res.ok) return [];
    const json = await res.json();
    return json?.data?.gearItems || [];
  } catch {
    return [];
  }
}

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

  const user = await getMe();
  const isProvider = user?.role === "PROVIDER";

  let gearItems: any[] = [];
  let categories: any[] = [];
  let providerShop: any = null;

  try {
    const [items, categoryResponse, configResult] = await Promise.all([
      isProvider ? getProviderGearItems() : getAllGearItems(),
      getGearCategories(),
      getActivePlatformConfig(user),
    ]);
    gearItems = Array.isArray(items) ? items : [];
    categories = Array.isArray(categoryResponse) ? categoryResponse : [];
    providerShop = configResult.shop;
  } catch (error) {
    console.error("Error fetching gear data:", error);
  }

  const filteredGear = gearItems.filter((item: any) => {
    const matchesSearch =
      !searchQuery ||
      item.name?.toLowerCase().includes(searchQuery) ||
      item.description?.toLowerCase().includes(searchQuery) ||
      item.category?.name?.toLowerCase().includes(searchQuery);

    const matchesCategory = !categoryFilter || item.categoryId === categoryFilter;

    return matchesSearch && matchesCategory;
  });

  const displayName = isProvider
    ? providerShop?.name || user?.name || "Your shop"
    : "Premium rental catalog";

  return (
    <div className="min-h-screen w-full bg-background text-foreground">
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
              <BreadcrumbPage>{isProvider ? `${displayName} Listings` : "All Gear"}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <div className="flex flex-col justify-between gap-5 border-b border-border pb-8 md:flex-row md:items-end">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-fog px-3.5 py-1.5 text-xs font-semibold text-forest">
              <Sparkles className="h-3.5 w-3.5" />
              {displayName}
            </div>

            <div className="space-y-3">
              <h1 className="max-w-3xl text-4xl leading-[0.98] sm:text-5xl">
                {isProvider ? `${displayName} listings` : "Rental gear, curated for confident shoots"}
              </h1>
              <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                {isProvider
                  ? `Browse available rentals from ${displayName}.`
                  : "Browse cameras, lenses, audio, and lighting with clear pricing and availability."}
              </p>
            </div>
          </div>

          <div className="flex w-fit items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-xs font-medium text-muted-foreground">
            <Package className="h-3.5 w-3.5 text-primary" />
            <strong className="text-foreground">{filteredGear.length}</strong>
            items found
          </div>
        </div>

        <GearFilters categories={categories} />

        {filteredGear.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 pt-2 md:grid-cols-2 lg:grid-cols-3">
            {filteredGear.map((item: any) => (
              <Link href={`/gear-items/${item.id}`} key={item.id} className="group block h-full">
                <GearItemCard {...item} />
              </Link>
            ))}
          </div>
        ) : (
          <div className="space-y-4 rounded-[10px] border border-border bg-card p-16 text-center">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-fog">
              <Package className="h-6 w-6 text-forest" />
            </span>
            <h3 className="text-lg text-foreground">No gear found</h3>
            <p className="mx-auto max-w-sm text-sm leading-relaxed text-muted-foreground">
              We couldn&apos;t find any gear matching your current search or filters.
            </p>
            {(searchQuery || categoryFilter) && (
              <Button
                asChild
                variant="outline"
                className="mt-2 rounded-full border-border px-6 text-foreground hover:bg-muted"
              >
                <Link href="/gear-items">Clear filters</Link>
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
