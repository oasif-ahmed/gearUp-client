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

export type ActiveShop = {
  id: string;
  providerId: string;
  slug: string;
  name: string;
  settings?: Partial<RentalConfig> | null;
  isActive: boolean;
} | null;

export async function getActiveShop(): Promise<ActiveShop> {
  try {
    const res = await fetch(`${process.env.BACKEND_API_URL}/api/shops/active`, { cache: "no-store" });
    if (!res.ok) return null;
    const json = await res.json();
    return (json?.data?.shop as ActiveShop) ?? null;
  } catch {
    return null;
  }
}

export async function getActivePlatformConfig(): Promise<{ config: RentalConfig; shop: ActiveShop }> {
  const shop = await getActiveShop();
  return {
    shop,
    config: mergeRentalConfig((shop?.settings as Partial<RentalConfig> | null) ?? null),
  };
}
