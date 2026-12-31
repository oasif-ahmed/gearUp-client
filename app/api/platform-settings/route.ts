import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { rentalConfig, RentalConfig } from "@/lib/rental.config";

function mergeConfig(saved?: Partial<RentalConfig> | null): RentalConfig {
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

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const providerId = searchParams.get("providerId");
  if (!providerId) return NextResponse.json({ config: rentalConfig, shop: null });

  try {
    const res = await fetch(`${process.env.BACKEND_API_URL}/api/shops`, { cache: "no-store" });
    const json = await res.json();
    const shops = json?.data?.shops || [];
    const shop = shops.find((s: any) => s.providerId === providerId);
    const saved = (shop?.settings as Partial<RentalConfig> | null) ?? null;
    return NextResponse.json({ config: mergeConfig(saved), shop: shop ?? null });
  } catch {
    return NextResponse.json({ config: rentalConfig, shop: null });
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      providerId?: string;
      name?: string;
      settings?: Partial<RentalConfig>;
      isActive?: boolean;
    };

    if (!body.providerId || !body.settings) {
      return NextResponse.json(
        { ok: false, error: "providerId and settings are required" },
        { status: 400 }
      );
    }

    const cookieStore = await cookies();
    const token = cookieStore.get("accessToken")?.value;

    const res = await fetch(
      `${process.env.BACKEND_API_URL}/api/admin/providers/${encodeURIComponent(body.providerId)}/shop`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({
          name: body.name,
          settings: body.settings,
          isActive: body.isActive ?? true,
        }),
      }
    );

    const json = await res.json().catch(() => ({}));
    if (!res.ok || !json?.success) {
      return NextResponse.json(
        { ok: false, error: json?.message || "Failed to save shop settings" },
        { status: res.status || 500 }
      );
    }

    return NextResponse.json({ ok: true, shop: json.data?.shop ?? null });
  } catch (error) {
    return NextResponse.json(
      { ok: false, error: error instanceof Error ? error.message : "Failed to save settings" },
      { status: 500 }
    );
  }
}
