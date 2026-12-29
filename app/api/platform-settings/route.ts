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
  const providerId = searchParams.get("providerId") || "global";

  try {
    const res = await fetch(
      `${process.env.BACKEND_API_URL}/api/admin/provider-settings/${encodeURIComponent(providerId)}`,
      { cache: "no-store" }
    );
    const json = await res.json();
    return NextResponse.json(mergeConfig(json?.data));
  } catch {
    return NextResponse.json(rentalConfig);
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      providerId?: string;
      settings?: Partial<RentalConfig>;
    };

    const providerId = body.providerId || "global";

    if (!body.settings) {
      return NextResponse.json(
        { ok: false, error: "settings are required" },
        { status: 400 }
      );
    }

    const cookieStore = await cookies();
    const token = cookieStore.get("accessToken")?.value;

    const res = await fetch(`${process.env.BACKEND_API_URL}/api/admin/provider-settings`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify({
        providerId,
        settings: body.settings,
      }),
    });

    const json = await res.json();
    if (!res.ok || !json?.success) {
      return NextResponse.json(
        { ok: false, error: json?.message || "Failed to save settings" },
        { status: res.status || 500 }
      );
    }

    return NextResponse.json({ ok: true, providerId: body.providerId, settings: json.data });
  } catch (error) {
    return NextResponse.json(
      { ok: false, error: error instanceof Error ? error.message : "Failed to save settings" },
      { status: 500 }
    );
  }
}
