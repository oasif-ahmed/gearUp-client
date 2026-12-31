import { getBackendUrl } from "@/lib/backend-url";
import { cookies } from "next/headers";
import { rentalConfig, RentalConfig } from "@/lib/rental.config";

export function mergeRentalConfig(saved?: Partial<RentalConfig> | null): RentalConfig {
  if (!saved) return rentalConfig;
  return {
    ...rentalConfig,
    ...saved,
    brand: { ...rentalConfig.brand, ...saved.brand },
    terminology: { ...rentalConfig.terminology, ...saved.terminology },
    theme: { ...rentalConfig.theme, ...saved.theme },
    homepage: { ...rentalConfig.homepage, ...saved.homepage },
  };
}

export type ProviderShop = {
  id: string;
  providerId: string;
  slug: string;
  name: string;
  settings?: Partial<RentalConfig> | null;
  isActive: boolean;
} | null;

type PlatformUser = { id?: string; role?: string } | null;

// RentGrid (global) homepage is shown to admins and visitors (non-providers).
// A provider sees only their own admin-configured name/branding/homepage.
export async function getActivePlatformConfig(
  user?: PlatformUser,
): Promise<{ config: RentalConfig; shop: ProviderShop }> {
  if (user?.role === "PROVIDER") {
    try {
      const token = (await cookies()).get("accessToken")?.value;
      if (!token) return { config: rentalConfig, shop: null };

      const res = await fetch(`${getBackendUrl()}/api/provider/shop`, {
        headers: { Authorization: `Bearer ${token}` },
        cache: "no-store",
      });
      if (!res.ok) return { config: rentalConfig, shop: null };

      const json = await res.json();
      const shop = (json?.data?.shop as ProviderShop) ?? null;
      return { shop, config: mergeRentalConfig(shop?.settings ?? null) };
    } catch {
      return { config: rentalConfig, shop: null };
    }
  }

  try {
    const res = await fetch(`${getBackendUrl()}/api/platform-settings`, {
      cache: "no-store",
    });
    if (!res.ok) return { config: rentalConfig, shop: null };
    const json = await res.json();
    return {
      shop: null,
      config: mergeRentalConfig(json?.data?.settings ?? null),
    };
  } catch {
    return { config: rentalConfig, shop: null };
  }
}
