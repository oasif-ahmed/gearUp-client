import { getBackendUrl } from "@/lib/backend-url";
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

async function adminHeaders() {
  const token = (await cookies()).get("accessToken")?.value;
  return {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const providerId = searchParams.get("providerId");
  if (!providerId) return NextResponse.json({ config: rentalConfig, shop: null });

  try {
    const res = await fetch(
      `${getBackendUrl()}/api/admin/providers/${encodeURIComponent(providerId)}/shop`,
      { headers: await adminHeaders(), cache: "no-store" },
    );
    if (!res.ok) return NextResponse.json({ config: rentalConfig, shop: null });
    const json = await res.json();
    const shop = json?.data?.shop ?? null;
    return NextResponse.json({ config: mergeConfig(shop?.settings ?? null), shop });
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
    };

    if (!body.providerId || !body.settings) {
      return NextResponse.json(
        { ok: false, error: "providerId and settings are required" },
        { status: 400 }
      );
    }

    const res = await fetch(
      `${getBackendUrl()}/api/admin/providers/${encodeURIComponent(body.providerId)}/shop`,
      {
        method: "PUT",
        headers: await adminHeaders(),
        body: JSON.stringify({ name: body.name, settings: body.settings }),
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
