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

export async function GET() {
  try {
    const res = await fetch(`${getBackendUrl()}/api/platform-settings`, {
      cache: "no-store",
    });
    if (!res.ok) return NextResponse.json({ config: rentalConfig });
    const json = await res.json();
    return NextResponse.json({ config: mergeConfig(json?.data?.settings ?? null) });
  } catch {
    return NextResponse.json({ config: rentalConfig });
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { settings?: Partial<RentalConfig> };
    if (!body.settings) {
      return NextResponse.json({ ok: false, error: "settings are required" }, { status: 400 });
    }

    const token = (await cookies()).get("accessToken")?.value;
    const res = await fetch(`${getBackendUrl()}/api/platform-settings`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify({ settings: body.settings }),
    });

    const json = await res.json().catch(() => ({}));
    if (!res.ok || !json?.success) {
      return NextResponse.json(
        { ok: false, error: json?.message || "Failed to save platform settings" },
        { status: res.status || 500 }
      );
    }

    return NextResponse.json({ ok: true, settings: json.data?.settings ?? null });
  } catch (error) {
    return NextResponse.json(
      { ok: false, error: error instanceof Error ? error.message : "Failed to save settings" },
      { status: 500 }
    );
  }
}
