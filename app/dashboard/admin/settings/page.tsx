"use client";

import { useEffect, useState } from "react";
import { rentalConfig, RentalConfig, RentalPresetKey } from "@/lib/rental.config";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

const PRESET_DEFAULTS: Record<RentalPresetKey, Partial<RentalConfig>> = {
  gear: {
    preset: "gear",
    brand: { ...rentalConfig.brand, name: "GearUp", tagline: "Rent professional camera, audio, and production gear." },
    terminology: { itemSingular: "Gear", itemPlural: "Gear", categoryLabel: "Category", unitLabel: "day", ctaLabel: "Rent Now" },
    theme: { primaryColor: "#2563eb", accentColor: "#f59e0b" },
  },
  car: {
    preset: "car",
    brand: { ...rentalConfig.brand, name: "DriveHub", tagline: "Flexible car rentals for every journey." },
    terminology: { itemSingular: "Car", itemPlural: "Cars", categoryLabel: "Vehicle Type", unitLabel: "day", ctaLabel: "Book Now" },
    theme: { primaryColor: "#0f766e", accentColor: "#f97316" },
  },
  equipment: {
    preset: "equipment",
    brand: { ...rentalConfig.brand, name: "EquipRent", tagline: "Reliable tools and equipment on demand." },
    terminology: { itemSingular: "Equipment", itemPlural: "Equipment", categoryLabel: "Equipment Type", unitLabel: "day", ctaLabel: "Reserve Now" },
    theme: { primaryColor: "#4f46e5", accentColor: "#10b981" },
  },
};

interface ProviderOption { id: string; name?: string; email?: string; }

export default function AdminPlatformSettingsPage({ providers = [] }: { providers?: ProviderOption[] }) {
  const [scope, setScope] = useState<"global" | "provider">("global");
  const [providerId, setProviderId] = useState(providers[0]?.id || "");
  const [shopName, setShopName] = useState("");
  const [globalConfig, setGlobalConfig] = useState<RentalConfig>(rentalConfig);
  const [providerConfig, setProviderConfig] = useState<RentalConfig>(rentalConfig);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<string | null>(null);

  const config = scope === "global" ? globalConfig : providerConfig;
  const setConfig = scope === "global" ? setGlobalConfig : setProviderConfig;
  const selectedProvider = providers.find((p) => p.id === providerId);

  useEffect(() => {
    if (scope === "global") {
      fetch("/api/global-settings")
        .then((r) => r.json())
        .then((data) => { if (data?.config) setGlobalConfig(data.config); })
        .catch(() => {});
      return;
    }

    if (!providerId) return;
    fetch(`/api/platform-settings?providerId=${encodeURIComponent(providerId)}`)
      .then((r) => r.json())
      .then((data) => {
        if (data?.config) setProviderConfig(data.config);
        setShopName(data?.shop?.name || selectedProvider?.name || "");
      })
      .catch(() => {});
  }, [scope, providerId]);

  const applyPreset = (key: RentalPresetKey) => {
    const preset = PRESET_DEFAULTS[key];
    setConfig((prev) => ({
      ...prev,
      preset: key,
      brand: { ...prev.brand, ...preset.brand },
      terminology: { ...prev.terminology, ...preset.terminology },
      theme: { ...prev.theme, ...preset.theme },
    }));
  };

  const setHomepage = (patch: Partial<RentalConfig["homepage"]>) =>
    setConfig((prev) => ({ ...prev, homepage: { ...prev.homepage, ...patch } }));

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (scope === "provider" && !providerId) { setStatus("Select a provider first."); return; }
    setSaving(true);
    setStatus(null);
    try {
      const res = await fetch(scope === "global" ? "/api/global-settings" : "/api/platform-settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          scope === "global"
            ? { settings: globalConfig }
            : { providerId, name: shopName, settings: providerConfig }
        ),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data?.ok) throw new Error(data?.error || `Failed to save (${res.status})`);
      if (scope === "provider" && data?.shop?.name) setShopName(data.shop.name);
      setStatus(
        scope === "global"
          ? "Saved RentGrid homepage settings (visible to admin and logged-out visitors)."
          : "Saved. These details will show only to this provider when they log in."
      );
    } catch (err) {
      setStatus(err instanceof Error ? err.message : "Error saving settings.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6 py-4">
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-semibold">Platform Settings</CardTitle>
          <CardDescription>
            Single RentGrid domain, one database. Edit the RentGrid homepage (admin + logged-out visitors) or a selected provider&apos;s homepage (only that provider when logged in).
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap gap-2">
            <Button type="button" size="sm" variant={scope === "global" ? "default" : "outline"} onClick={() => { setScope("global"); setStatus(null); }}>
              RentGrid Homepage (Admin / Public)
            </Button>
            <Button type="button" size="sm" variant={scope === "provider" ? "default" : "outline"} onClick={() => { setScope("provider"); setStatus(null); }}>
              Provider Homepage (Provider Only)
            </Button>
          </div>

          {scope === "provider" && (
            <div className="space-y-4 pt-2">
              <div className="space-y-2">
                <Label>Provider</Label>
                <select
                  value={providerId}
                  onChange={(e) => { setProviderId(e.target.value); setStatus(null); }}
                  className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm"
                >
                  <option value="">Select provider</option>
                  {providers.map((p) => (
                    <option key={p.id} value={p.id}>{p.name || p.email} ({p.email})</option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="shop-name">Shop / Business Name</Label>
                <Input id="shop-name" value={shopName} onChange={(e) => setShopName(e.target.value)} placeholder="Car Zone Rentals" />
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{scope === "global" ? "RentGrid Homepage & Branding" : "Provider Homepage & Branding"}</CardTitle>
          <CardDescription>
            {scope === "global"
              ? "Shown to admin and when no one is logged in. Providers see their own homepage instead."
              : "Shown only to the selected provider when they log in, along with only their own listings."}
          </CardDescription>
          <div className="flex flex-wrap items-center gap-2 pt-2">
            <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Quick Presets:</span>
            {(["gear", "car", "equipment"] as RentalPresetKey[]).map((key) => (
              <Button key={key} type="button" size="sm" variant={config.preset === key ? "default" : "outline"} onClick={() => applyPreset(key)} className="capitalize">{key}</Button>
            ))}
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSave} className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="platform-name">Website / Brand Name</Label>
                <Input id="platform-name" value={config.brand.name} onChange={(e) => setConfig({ ...config, brand: { ...config.brand, name: e.target.value } })} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="currency-symbol">Currency Symbol</Label>
                <Input id="currency-symbol" value={config.brand.currencySymbol} onChange={(e) => setConfig({ ...config, brand: { ...config.brand, currencySymbol: e.target.value } })} />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="platform-tagline">Tagline</Label>
              <Input id="platform-tagline" value={config.brand.tagline} onChange={(e) => setConfig({ ...config, brand: { ...config.brand, tagline: e.target.value } })} />
            </div>

            <div className="space-y-4 border-t pt-5">
              <div>
                <h3 className="text-sm font-semibold">Homepage Hero</h3>
                <p className="text-xs text-muted-foreground">Main hero text shown on the homepage.</p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2"><Label>Hero Eyebrow</Label><Input value={config.homepage?.heroEyebrow ?? ""} onChange={(e) => setHomepage({ heroEyebrow: e.target.value })} /></div>
                <div className="space-y-2"><Label>Hero Button Label</Label><Input value={config.homepage?.heroCtaLabel ?? ""} onChange={(e) => setHomepage({ heroCtaLabel: e.target.value })} /></div>
                <div className="space-y-2"><Label>Hero Title</Label><Input value={config.homepage?.heroTitle ?? ""} onChange={(e) => setHomepage({ heroTitle: e.target.value })} /></div>
                <div className="space-y-2"><Label>Hero Subtitle</Label><Input value={config.homepage?.heroSubtitle ?? ""} onChange={(e) => setHomepage({ heroSubtitle: e.target.value })} /></div>
              </div>
              <div className="space-y-2"><Label>Hero Description</Label><Input value={config.homepage?.heroDescription ?? ""} onChange={(e) => setHomepage({ heroDescription: e.target.value })} /></div>
            </div>

            <div className="space-y-4 border-t pt-5">
              <div>
                <h3 className="text-sm font-semibold">Homepage Sections</h3>
                <p className="text-xs text-muted-foreground">Section headings/subtext used on the homepage.</p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2"><Label>Services Eyebrow</Label><Input value={config.homepage?.servicesEyebrow ?? ""} onChange={(e) => setHomepage({ servicesEyebrow: e.target.value })} /></div>
                <div className="space-y-2"><Label>Services Subtitle</Label><Input value={config.homepage?.servicesSub ?? ""} onChange={(e) => setHomepage({ servicesSub: e.target.value })} /></div>
                <div className="space-y-2"><Label>Inventory Eyebrow</Label><Input value={config.homepage?.inventoryEyebrow ?? ""} onChange={(e) => setHomepage({ inventoryEyebrow: e.target.value })} /></div>
                <div className="space-y-2"><Label>Inventory Subtitle</Label><Input value={config.homepage?.inventorySub ?? ""} onChange={(e) => setHomepage({ inventorySub: e.target.value })} /></div>
                <div className="space-y-2"><Label>Why Eyebrow</Label><Input value={config.homepage?.whyEyebrow ?? ""} onChange={(e) => setHomepage({ whyEyebrow: e.target.value })} /></div>
                <div className="space-y-2"><Label>Why CTA Label</Label><Input value={config.homepage?.whyCtaLabel ?? ""} onChange={(e) => setHomepage({ whyCtaLabel: e.target.value })} /></div>
                <div className="space-y-2"><Label>How It Works Eyebrow</Label><Input value={config.homepage?.howItWorksEyebrow ?? ""} onChange={(e) => setHomepage({ howItWorksEyebrow: e.target.value })} /></div>
                <div className="space-y-2"><Label>How It Works Subtitle</Label><Input value={config.homepage?.howItWorksSub ?? ""} onChange={(e) => setHomepage({ howItWorksSub: e.target.value })} /></div>
                <div className="space-y-2"><Label>Pricing Eyebrow</Label><Input value={config.homepage?.pricingEyebrow ?? ""} onChange={(e) => setHomepage({ pricingEyebrow: e.target.value })} /></div>
                <div className="space-y-2"><Label>Pricing Subtitle</Label><Input value={config.homepage?.pricingSub ?? ""} onChange={(e) => setHomepage({ pricingSub: e.target.value })} /></div>
                <div className="space-y-2"><Label>FAQ Eyebrow</Label><Input value={config.homepage?.faqEyebrow ?? ""} onChange={(e) => setHomepage({ faqEyebrow: e.target.value })} /></div>
                <div className="space-y-2"><Label>FAQ Support Text</Label><Input value={config.homepage?.faqSubtext ?? ""} onChange={(e) => setHomepage({ faqSubtext: e.target.value })} /></div>
              </div>
            </div>

            <div className="space-y-4 border-t pt-5">
              <div>
                <h3 className="text-sm font-semibold">Terminology</h3>
                <p className="text-xs text-muted-foreground">Labels used for this rental business type.</p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2"><Label>Item Singular</Label><Input value={config.terminology.itemSingular} onChange={(e) => setConfig({ ...config, terminology: { ...config.terminology, itemSingular: e.target.value } })} /></div>
                <div className="space-y-2"><Label>Item Plural</Label><Input value={config.terminology.itemPlural} onChange={(e) => setConfig({ ...config, terminology: { ...config.terminology, itemPlural: e.target.value } })} /></div>
                <div className="space-y-2"><Label>Unit Label</Label><Input value={config.terminology.unitLabel} onChange={(e) => setConfig({ ...config, terminology: { ...config.terminology, unitLabel: e.target.value } })} /></div>
                <div className="space-y-2"><Label>CTA Button Label</Label><Input value={config.terminology.ctaLabel} onChange={(e) => setConfig({ ...config, terminology: { ...config.terminology, ctaLabel: e.target.value } })} /></div>
              </div>
            </div>

            {status && <p className="rounded-md bg-muted px-3 py-2 text-sm text-foreground">{status}</p>}
            <Button type="submit" disabled={saving || (scope === "provider" && !providerId)}>
              {saving ? "Saving..." : scope === "global" ? "Save RentGrid Homepage" : "Save Provider Homepage"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
