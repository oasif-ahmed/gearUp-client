import { rentalConfig, RentalConfig } from "@/lib/rental.config";

export async function getActivePlatformConfig(
  userEmail?: string,
  role?: string,
  userId?: string
): Promise<RentalConfig> {
  let endpoint: string | null = null;

  if (role === "PROVIDER" && userEmail) {
    endpoint = `${process.env.BACKEND_API_URL}/api/admin/provider-settings/${encodeURIComponent(userEmail)}`;
  } else if (role === "CUSTOMER" && userId) {
    endpoint = `${process.env.BACKEND_API_URL}/api/admin/customer-provider-settings/${encodeURIComponent(userId)}`;
  }

  if (!endpoint) {
    return rentalConfig;
  }

  try {
    const res = await fetch(endpoint, { cache: "no-store" });
    if (!res.ok) return rentalConfig;
    const json = await res.json();
    const savedSettings = json?.data as Partial<RentalConfig> | null;
    if (!savedSettings) return rentalConfig;

    return {
      ...rentalConfig,
      ...savedSettings,
      brand: { ...rentalConfig.brand, ...savedSettings.brand },
      terminology: { ...rentalConfig.terminology, ...savedSettings.terminology },
      theme: { ...rentalConfig.theme, ...savedSettings.theme },
      homepage: { ...rentalConfig.homepage, ...savedSettings.homepage },
    };
  } catch {
    return rentalConfig;
  }
}
