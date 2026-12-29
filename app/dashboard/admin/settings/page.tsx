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

interface ProviderOption {
  id: string;
  name?: string;
  email?: string;
}

export default function AdminPlatformSettingsPage({
  providers = [],
}: {
  providers?: ProviderOption[];
}) {
  const [selectedProviderEmail, setSelectedProviderEmail] = useState<string>(
    providers[0]?.email || ""
  );
  const [config, setConfig] = useState<RentalConfig>(rentalConfig);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<string | null>(null);

  useEffect(() => {
    if (!selectedProviderEmail) return;
    fetch(`/api/platform-settings?providerId=${encodeURIComponent(selectedProviderEmail)}`)
      .then((res) => res.json())
      .then((data: RentalConfig) => setConfig(data))
      .catch(() => {});
  }, [selectedProviderEmail]);

  const applyPreset = (key: RentalPresetKey) => {
    const preset = PRESET_DEFAULTS[key];
    setConfig((prev) => ({
      ...prev,
      preset: key,
      brand: { ...prev.brand, ...preset.brand },
      terminology: { ...prev.terminology, ...preset.terminology },
      theme: { ...prev.theme, ...preset.theme },
    }));
    setStatus(null);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setStatus(null);
    try {
      const res = await fetch("/api/platform-settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          providerId: selectedProviderEmail || "global",
          settings: config,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.error || `Failed to save (${res.status})`);
      setStatus("Saved! Refresh the page to see your updated platform settings.");
    } catch (err) {
      setStatus(err instanceof Error ? err.message : "Error saving settings. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6 py-4">
      {providers.length > 0 && (
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-semibold">Target Provider</CardTitle>
            <CardDescription>
              Select which provider&apos;s branding and terminology you want to customize.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <select
              value={selectedProviderEmail}
              onChange={(e) => {
                setSelectedProviderEmail(e.target.value);
                setStatus(null);
              }}
              className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-xs transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            >
              {providers.map((p) => (
                <option key={p.id} value={p.email || p.id}>
                  {p.name || p.email || p.id} ({p.email})
                </option>
              ))}
            </select>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Platform Settings</CardTitle>
          <CardDescription>
            Customize your white-label rental platform name, terminology, and theme colors without changing the database.
          </CardDescription>
          <div className="flex flex-wrap items-center gap-2 pt-2">
            <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Quick Presets:
            </span>
            {(["gear", "car", "equipment"] as RentalPresetKey[]).map((key) => (
              <Button
                key={key}
                type="button"
                size="sm"
                variant={config.preset === key ? "default" : "outline"}
                onClick={() => applyPreset(key)}
                className="capitalize"
              >
                {key}
              </Button>
            ))}
          </div>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSave} className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="platform-name">Platform Name</Label>
                <Input
                  id="platform-name"
                  value={config.brand.name}
                  onChange={(e) =>
                    setConfig({ ...config, brand: { ...config.brand, name: e.target.value } })
                  }
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="currency-symbol">Currency Symbol</Label>
                <Input
                  id="currency-symbol"
                  value={config.brand.currencySymbol}
                  onChange={(e) =>
                    setConfig({
                      ...config,
                      brand: { ...config.brand, currencySymbol: e.target.value },
                    })
                  }
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="platform-tagline">Tagline</Label>
              <Input
                id="platform-tagline"
                value={config.brand.tagline}
                onChange={(e) =>
                  setConfig({ ...config, brand: { ...config.brand, tagline: e.target.value } })
                }
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="item-singular">Item Singular (e.g. Car, Gear)</Label>
                <Input
                  id="item-singular"
                  value={config.terminology.itemSingular}
                  onChange={(e) =>
                    setConfig({
                      ...config,
                      terminology: { ...config.terminology, itemSingular: e.target.value },
                    })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="item-plural">Item Plural (e.g. Cars, Gear)</Label>
                <Input
                  id="item-plural"
                  value={config.terminology.itemPlural}
                  onChange={(e) =>
                    setConfig({
                      ...config,
                      terminology: { ...config.terminology, itemPlural: e.target.value },
                    })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="unit-label">Unit Label (e.g. day, hour)</Label>
                <Input
                  id="unit-label"
                  value={config.terminology.unitLabel}
                  onChange={(e) =>
                    setConfig({
                      ...config,
                      terminology: { ...config.terminology, unitLabel: e.target.value },
                    })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="cta-label">CTA Button Label (e.g. Book Now)</Label>
                <Input
                  id="cta-label"
                  value={config.terminology.ctaLabel}
                  onChange={(e) =>
                    setConfig({
                      ...config,
                      terminology: { ...config.terminology, ctaLabel: e.target.value },
                    })
                  }
                />
              </div>
            </div>

            <div className="space-y-4 border-t pt-5">
              <div>
                <h3 className="text-sm font-semibold">Homepage Copy</h3>
                <p className="text-xs text-muted-foreground">
                  Customize the hero and section text shown on the homepage.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="hero-eyebrow">Hero Eyebrow</Label>
                  <Input
                    id="hero-eyebrow"
                    value={config.homepage?.heroEyebrow ?? ""}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        homepage: { ...config.homepage, heroEyebrow: e.target.value },
                      })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="hero-cta">Hero Button Label</Label>
                  <Input
                    id="hero-cta"
                    value={config.homepage?.heroCtaLabel ?? ""}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        homepage: { ...config.homepage, heroCtaLabel: e.target.value },
                      })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="hero-title">Hero Title</Label>
                  <Input
                    id="hero-title"
                    value={config.homepage?.heroTitle ?? ""}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        homepage: { ...config.homepage, heroTitle: e.target.value },
                      })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="hero-subtitle">Hero Subtitle</Label>
                  <Input
                    id="hero-subtitle"
                    value={config.homepage?.heroSubtitle ?? ""}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        homepage: { ...config.homepage, heroSubtitle: e.target.value },
                      })
                    }
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="hero-description">Hero Description</Label>
                <Input
                  id="hero-description"
                  value={config.homepage?.heroDescription ?? ""}
                  onChange={(e) =>
                    setConfig({
                      ...config,
                      homepage: { ...config.homepage, heroDescription: e.target.value },
                    })
                  }
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="why-cta">Why Section Button</Label>
                  <Input
                    id="why-cta"
                    value={config.homepage?.whyCtaLabel ?? ""}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        homepage: { ...config.homepage, whyCtaLabel: e.target.value },
                      })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="faq-subtext">FAQ Support Text</Label>
                  <Input
                    id="faq-subtext"
                    value={config.homepage?.faqSubtext ?? ""}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        homepage: { ...config.homepage, faqSubtext: e.target.value },
                      })
                    }
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="services-eyebrow">Services Eyebrow</Label>
                  <Input
                    id="services-eyebrow"
                    value={config.homepage?.servicesEyebrow ?? ""}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        homepage: { ...config.homepage, servicesEyebrow: e.target.value },
                      })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="services-sub">Services Subtitle</Label>
                  <Input
                    id="services-sub"
                    value={config.homepage?.servicesSub ?? ""}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        homepage: { ...config.homepage, servicesSub: e.target.value },
                      })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="inventory-eyebrow">Inventory Eyebrow</Label>
                  <Input
                    id="inventory-eyebrow"
                    value={config.homepage?.inventoryEyebrow ?? ""}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        homepage: { ...config.homepage, inventoryEyebrow: e.target.value },
                      })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="inventory-sub">Inventory Subtitle</Label>
                  <Input
                    id="inventory-sub"
                    value={config.homepage?.inventorySub ?? ""}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        homepage: { ...config.homepage, inventorySub: e.target.value },
                      })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="why-eyebrow">Why Section Eyebrow</Label>
                  <Input
                    id="why-eyebrow"
                    value={config.homepage?.whyEyebrow ?? ""}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        homepage: { ...config.homepage, whyEyebrow: e.target.value },
                      })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="how-eyebrow">How It Works Eyebrow</Label>
                  <Input
                    id="how-eyebrow"
                    value={config.homepage?.howItWorksEyebrow ?? ""}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        homepage: { ...config.homepage, howItWorksEyebrow: e.target.value },
                      })
                    }
                  />
                </div>
                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="how-sub">How It Works Subtitle</Label>
                  <Input
                    id="how-sub"
                    value={config.homepage?.howItWorksSub ?? ""}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        homepage: { ...config.homepage, howItWorksSub: e.target.value },
                      })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="first-eyebrow">First Rental Eyebrow</Label>
                  <Input
                    id="first-eyebrow"
                    value={config.homepage?.firstRentalEyebrow ?? ""}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        homepage: { ...config.homepage, firstRentalEyebrow: e.target.value },
                      })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="first-sub">First Rental Subtitle</Label>
                  <Input
                    id="first-sub"
                    value={config.homepage?.firstRentalSub ?? ""}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        homepage: { ...config.homepage, firstRentalSub: e.target.value },
                      })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="pricing-eyebrow">Pricing Eyebrow</Label>
                  <Input
                    id="pricing-eyebrow"
                    value={config.homepage?.pricingEyebrow ?? ""}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        homepage: { ...config.homepage, pricingEyebrow: e.target.value },
                      })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="pricing-sub">Pricing Subtitle</Label>
                  <Input
                    id="pricing-sub"
                    value={config.homepage?.pricingSub ?? ""}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        homepage: { ...config.homepage, pricingSub: e.target.value },
                      })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="faq-eyebrow">FAQ Eyebrow</Label>
                  <Input
                    id="faq-eyebrow"
                    value={config.homepage?.faqEyebrow ?? ""}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        homepage: { ...config.homepage, faqEyebrow: e.target.value },
                      })
                    }
                  />
                </div>
              </div>
            </div>

            {status && (
              <p className="rounded-md bg-muted px-3 py-2 text-sm text-foreground">
                {status}
              </p>
            )}

            <Button type="submit" disabled={saving}>
              {saving ? "Saving..." : "Save Platform Settings"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
