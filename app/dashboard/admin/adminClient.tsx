"use client";

import { AnimatePresence } from "framer-motion";
import AnimatedModal from "@/components/shared/animated-modal";
import RubberSegment from "@/components/react-bits/RubberSegment";
import AdminPlatformSettingsPage from "./settings/page";
import WakeSlider from "@/components/shared/WakeSlider";

const getFulfillmentProgress = (status?: string) => {
  const s = (status || "").toUpperCase();
  if (s === "COMPLETED" || s === "RETURNED") return 100;
  if (s === "ACTIVE" || s === "SHIPPED" || s === "PICKED_UP") return 75;
  if (s === "CONFIRMED" || s === "APPROVED") return 45;
  if (s === "PENDING") return 20;
  return 0;
};

import React, { useState, useEffect, useRef } from "react";
import * as animeModule from "animejs";
import { useTheme } from "@/components/theme-provider";
import {
  Users,
  Package,
  Layers,
  Receipt,
  Settings,
  FolderPlus,
  Tag,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  AlertCircle,
  X,
  UserCheck,
  Calendar,
  Mail,
  Phone,
  Shield,
  ExternalLink,
  DollarSign,
  ShieldCheck,
  Box,
  Sun,
  Moon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function AdminDashboard({
  users = [],
  gearItems = [],
  rentalOrders = [],
  categories = [],
  onUpdateUserStatus,
  onCreateCategory,
}: {
  users: any;
  gearItems: any;
  rentalOrders: any;
  categories: any;
  onUpdateUserStatus?: (userId: string, activeStatus: string) => Promise<any>;
  onCreateCategory?: (categoryData: {
    name: string;
    description: string;
    image?: string;
  }) => Promise<any>;
}) {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState<
    "users" | "gear" | "rentals" | "categories" | "settings"
  >("users");

  // Animate list items on tab change
  useEffect(() => {
    setMounted(true);
  }, [activeTab]);

  // Safe array normalization
  const userList = Array.isArray(users) ? users : users?.users || [];
  const gearList = Array.isArray(gearItems)
    ? gearItems
    : gearItems?.gearItems || [];
  const rentalList = Array.isArray(rentalOrders)
    ? rentalOrders
    : rentalOrders?.rentalOrders || [];
  const categoryList = Array.isArray(categories)
    ? categories
    : categories?.categories || [];

  // Modal States & URL Synchronization
  const [selectedUser, setSelectedUser] = useState<any | null>(null);
  const [selectedRental, setSelectedRental] = useState<any | null>(null);
  const [selectedGear, setSelectedGear] = useState<any | null>(null);

  // Sync URL query parameters on mount & updates
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const userId = params.get("userId");
    const rentalId = params.get("rentalId");
    const gearId = params.get("gearId");

    if (userId && userList.length > 0) {
      const match = userList.find((u: any) => u.id === userId);
      if (match) {
        setSelectedUser(match);
        setActiveTab("users");
      }
    } else if (rentalId && rentalList.length > 0) {
      const match = rentalList.find((r: any) => r.id === rentalId);
      if (match) {
        setSelectedRental(match);
        setActiveTab("rentals");
      }
    } else if (gearId && gearList.length > 0) {
      const match = gearList.find((g: any) => g.id === gearId);
      if (match) {
        setSelectedGear(match);
        setActiveTab("gear");
      }
    }
  }, [users, gearItems, rentalOrders]);

  // URL State Handlers
  const openUserModal = (user: any) => {
    setSelectedUser(user);
    const url = new URL(window.location.href);
    url.searchParams.set("userId", user.id);
    url.searchParams.delete("rentalId");
    url.searchParams.delete("gearId");
    window.history.pushState({}, "", url.toString());
  };

  const openRentalModal = (rental: any) => {
    setSelectedRental(rental);
    const url = new URL(window.location.href);
    url.searchParams.set("rentalId", rental.id);
    url.searchParams.delete("userId");
    url.searchParams.delete("gearId");
    window.history.pushState({}, "", url.toString());
  };

  const openGearModal = (gear: any) => {
    setSelectedGear(gear);
    const url = new URL(window.location.href);
    url.searchParams.set("gearId", gear.id);
    url.searchParams.delete("userId");
    url.searchParams.delete("rentalId");
    window.history.pushState({}, "", url.toString());
  };

  const closeModal = () => {
    setSelectedUser(null);
    setSelectedRental(null);
    setSelectedGear(null);
    const url = new URL(window.location.href);
    url.searchParams.delete("userId");
    url.searchParams.delete("rentalId");
    url.searchParams.delete("gearId");
    window.history.pushState({}, "", url.toString());
  };

  // Interactive Category Accordion State
  const [expandedCategories, setExpandedCategories] = useState<
    Record<string, boolean>
  >({});

  const toggleCategoryExpand = (catId: string) => {
    setExpandedCategories((prev) => ({
      ...prev,
      [catId]: !prev[catId],
    }));
  };

  // New Category Form State
  // Change image state to accept a File object
  const [newCategoryName, setNewCategoryName] = useState("");
  const [newCategoryDesc, setNewCategoryDesc] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isSubmittingCat, setIsSubmittingCat] = useState(false);

  const suggestedCategories = [
    { name: "Cameras", description: "Mirrorless, DSLR, and cinema cameras for photo and video production." },
    { name: "Lenses", description: "Prime, zoom, and specialty lenses for every mount and shoot." },
    { name: "Audio", description: "Microphones, recorders, mixers, and monitoring for clean sound." },
    { name: "Lighting & Grip", description: "Lights, stands, modifiers, and grip essentials for shaping scenes." },
    { name: "Drones", description: "Aerial camera drones and accessories for cinematic overhead shots." },
    { name: "Tents", description: "Outdoor and event tents for camping, shelter, and on-location setups." },
    { name: "Camping Gear", description: "Sleeping bags, packs, stoves, and essentials for outdoor adventures." },
    { name: "Tripods & Supports", description: "Tripods, monopods, gimbals, and rigging support systems." },
    { name: "Backdrops", description: "Studio backdrops, stands, and surfaces for portraits and product shoots." },
    { name: "Strength & Training", description: "Dumbbells, benches, and training equipment for fitness sessions." },
  ];

  const handleCreateCategorySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCategoryName.trim()) return alert("Category name is required.");

    setIsSubmittingCat(true);
    try {
      let uploadedImageUrl = "default-category.png";

      // 1. If a file is selected, upload it directly to ImgBB
      if (selectedFile) {
        const formData = new FormData();
        formData.append("image", selectedFile);

        const apiKey = process.env.NEXT_PUBLIC_IMAGE_BB_API_KEY;
        if (!apiKey) {
          alert("ImgBB API key is missing in environment variables.");
          setIsSubmittingCat(false);
          return;
        }

        const imgbbRes = await fetch(
          `https://api.imgbb.com/1/upload?key=${apiKey}`,
          {
            method: "POST",
            body: formData,
          },
        );

        const imgbbData = await imgbbRes.json();

        if (imgbbData.success) {
          uploadedImageUrl = imgbbData.data.url; // Get direct image URL
        } else {
          alert("Failed to upload image to ImgBB.");
          setIsSubmittingCat(false);
          return;
        }
      }

      // 2. Pass the resulting ImgBB URL to your backend server action
      if (onCreateCategory) {
        const payload = {
          name: newCategoryName,
          description: newCategoryDesc,
          image: uploadedImageUrl,
        };

        const res = await onCreateCategory(payload);
        if (res?.success) {
          alert("Category created successfully!");
          setNewCategoryName("");
          setNewCategoryDesc("");
          setSelectedFile(null);
          window.location.reload();
        } else {
          alert(res?.message || "Failed to create category.");
        }
      }
    } catch (err) {
      console.error("Upload/Category Creation Error:", err);
      alert("An error occurred while uploading or saving the category.");
    } finally {
      setIsSubmittingCat(false);
    }
  };

  const handleStatusToggle = async (
    userId: string,
    currentStatus: string,
    e?: React.MouseEvent,
  ) => {
    if (e) e.stopPropagation();
    const targetStatus = currentStatus === "SUSPEND" ? "ACTIVE" : "SUSPEND";
    if (
      !confirm(
        `Are you sure you want to change user status to ${targetStatus}?`,
      )
    )
      return;

    try {
      if (onUpdateUserStatus) {
        const res = await onUpdateUserStatus(userId, targetStatus);
        if (res?.success) {
          window.location.reload();
        } else {
          alert(res?.message || "Failed to update user status.");
        }
      }
    } catch (err) {
      console.error(err);
      alert("An error occurred while updating status.");
    }
  };

  return (
    <div className="min-h-screen bg-background py-10 text-foreground text-xs w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header & Navigation Tabs */}
        <div className="border-b border-border pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              Administrator control panel
            </span>
            <h1 className="mt-2 text-4xl leading-[1.02] text-foreground">
              Platform Command Center
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-1 rounded-full bg-fog p-1">
            {mounted && (
              <Button
                variant="ghost"
                size="sm"
                className="h-8 px-3 rounded-none text-muted-foreground hover:text-foreground hover:bg-accent/10 uppercase"
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                aria-label="Toggle theme"
              >
                {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </Button>
            )}

            <RubberSegment
              aria-label="Admin dashboard sections"
              className="dashboard-rubber-segment"
              items={[
                {
                  value: "users",
                  label: `Users (${userList.length})`,
                  icon: <Users className="h-3.5 w-3.5" />,
                },
                {
                  value: "gear",
                  label: `Gear Directory (${gearList.length})`,
                  icon: <Package className="h-3.5 w-3.5" />,
                },
                {
                  value: "rentals",
                  label: `Rentals (${rentalList.length})`,
                  icon: <Receipt className="h-3.5 w-3.5" />,
                },
                {
                  value: "categories",
                  label: `Categories (${categoryList.length})`,
                  icon: <Layers className="h-3.5 w-3.5" />,
                },
                {
                  value: "settings",
                  label: "Platform Settings",
                  icon: <Settings className="h-3.5 w-3.5" />,
                },
              ]}
              value={activeTab}
              onChange={(next) =>
                setActiveTab(
                  next as "users" | "gear" | "rentals" | "categories" | "settings",
                )
              }
              size="sm"
              height={40}
              fontSize={12}
              padding={14}
              fontWeight={600}
              letterSpacing="normal"
              hoverOpacity={1}
              radius={999}
              inset={4}
              equalSlots={false}
              stretch={70}
              squash={1.5}
              speed={0.85}
              draggable={false}
            />
          </div>
        </div>

        {/* TAB 1: USERS */}
        {activeTab === "users" && (
          <div className="space-y-4">
            <div className="flex justify-between items-center border-b border-border pb-3">
              <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground font-semibold">
                Registered Platform Users ({userList.length})
              </h2>
              <span className="text-[10px] text-muted-foreground">
                Click any user card for inspection modal
              </span>
            </div>

            <div ref={containerRef} className="grid grid-cols-1 gap-3">
              {userList.map((u: any) => {
                const userStatus = u.activeStatus || "ACTIVE";
                const isSuspended = userStatus === "SUSPEND";

                return (
                  <div
                    key={u.id}
                    onClick={() => openUserModal(u)}
                    className="bg-card border border-border p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-foreground cursor-pointer transition-all shadow-xs group animate-item"
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className={`w-10 h-10 flex items-center justify-center border font-bold text-sm uppercase shrink-0 ${
                          isSuspended
                            ? "bg-destructive/10 border-destructive/25 text-destructive"
                            : "bg-primary border-primary text-primary-foreground"
                        }`}
                      >
                        {u.name ? u.name.slice(0, 2).toUpperCase() : "US"}
                      </div>
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-foreground text-sm group-hover:underline flex items-center gap-1">
                            {u.name || "Unnamed User"}
                            <ExternalLink className="h-3 w-3 opacity-0 group-hover:opacity-100 text-muted-foreground transition-opacity" />
                          </span>
                          <Badge
                            variant="outline"
                            className="rounded-none text-[9px] uppercase tracking-wider"
                          >
                            {u.role || "CUSTOMER"}
                          </Badge>
                        </div>
                        <p className="text-[11px] text-muted-foreground">
                          {u.email} • ID: #{u.id.slice(0, 8)}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 justify-between sm:justify-end border-t sm:border-t-0 pt-3 sm:pt-0 border-border">
                      <div className="flex items-center gap-1.5">
                        {isSuspended ? (
                          <AlertCircle className="h-3.5 w-3.5 text-destructive" />
                        ) : (
                          <CheckCircle2 className="h-3.5 w-3.5 text-forest" />
                        )}
                        <span
                          className={`text-[10px] uppercase font-semibold ${isSuspended ? "text-destructive" : "text-forest"}`}
                        >
                          {userStatus}
                        </span>
                      </div>

                      <Button
                        size="sm"
                        variant={isSuspended ? "default" : "outline"}
                        onClick={(e) => handleStatusToggle(u.id, userStatus, e)}
                        className={`rounded-none text-[10px] uppercase h-8 px-4 ${
                          isSuspended
                            ? "bg-primary text-primary-foreground hover:bg-primary/90"
                            : "text-destructive border-destructive/25 hover:bg-destructive/10"
                        }`}
                      >
                        {isSuspended ? "Activate Account" : "Suspend Account"}
                      </Button>
                    </div>
                  </div>
                );
              })}
              {userList.length === 0 && (
                <div className="rounded-full bg-fog p-12 text-center text-muted-foreground">
                  No users found in the system.
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 2: GEAR DIRECTORY */}
        {activeTab === "gear" && (
          <div className="space-y-4">
            <div className="flex justify-between items-center border-b border-border pb-3">
              <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground font-semibold">
                Global Gear Directory ({gearList.length} items)
              </h2>
              <span className="text-[10px] text-muted-foreground">
                Click any gear card for specification inspection
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {gearList.map((gear: any) => (
                <div
                  key={gear.id}
                  onClick={() => openGearModal(gear)}
                  className="border border-border p-4 bg-card flex flex-col justify-between shadow-xs hover:border-foreground cursor-pointer transition-all group animate-item"
                >
                  <div className="flex gap-3 mb-3">
                    <div className="w-14 h-14 bg-muted shrink-0 border border-border overflow-hidden">
                      <img
                        src={
                          gear.images?.[0] ||
                          "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=200&q=80"
                        }
                        alt={gear.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <span className="text-[10px] text-muted-foreground uppercase tracking-widest">
                        {gear.brand || "Brand"}
                      </span>
                      <h4 className="text-sm font-medium text-foreground truncate group-hover:underline flex items-center gap-1">
                        {gear.name}
                        <ExternalLink className="h-3 w-3 opacity-0 group-hover:opacity-100 text-muted-foreground transition-opacity" />
                      </h4>
                      <p className="text-xs font-bold text-foreground mt-0.5">
                        ৳{gear.pricePerDay} / day
                      </p>
                    </div>
                  </div>
                  <div className="flex justify-between items-center text-[10px] text-muted-foreground pt-3 border-t border-border">
                    <span>
                      Stock: {gear.quantity} | Dep: ৳{gear.securityDeposit}
                    </span>
                    <Badge
                      variant="outline"
                      className="rounded-none text-[9px] uppercase"
                    >
                      {gear.status || "AVAILABLE"}
                    </Badge>
                  </div>
                </div>
              ))}
              {gearList.length === 0 && (
                <div className="col-span-full rounded-full bg-fog p-12 text-center text-muted-foreground">
                  No gear items found.
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 3: RENTAL ORDERS */}
        {activeTab === "rentals" && (
          <div className="space-y-4">
            <div className="flex justify-between items-center border-b border-border pb-3">
              <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground font-semibold">
                Platform Rental Orders Manifest ({rentalList.length})
              </h2>
              <span className="text-[10px] text-muted-foreground">
                Click any rental order to inspect itemized manifest
              </span>
            </div>
            <div className="grid grid-cols-1 gap-3">
              {rentalList.map((ord: any) => (
                <div
                  key={ord.id}
                  onClick={() => openRentalModal(ord)}
                  className="bg-card border border-border p-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-xs hover:border-primary cursor-pointer transition-all group"
                >
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold text-foreground text-sm group-hover:underline flex items-center gap-1">
                        #{ord.id.slice(0, 8).toUpperCase()}
                        <ExternalLink className="h-3 w-3 opacity-0 group-hover:opacity-100 text-muted-foreground transition-opacity" />
                      </span>
                      <Badge
                        variant="outline"
                        className="rounded-none text-[10px] uppercase"
                      >
                        {ord.status}
                      </Badge>
                    </div>
                    <p className="text-[11px] text-muted-foreground">
                      Customer:{" "}
                      <strong className="text-foreground">
                        {ord.customer?.name || "N/A"}
                      </strong>{" "}
                      ({ord.customer?.email})
                    </p>
                  </div>

                  <div className="flex items-center gap-6 bg-card p-3 border border-border w-full md:w-auto justify-between">
                    <div>
                      <span className="text-[10px] text-muted-foreground block uppercase">
                        Rental Window
                      </span>
                      <span className="text-foreground font-medium">
                        {new Date(ord.startDate).toLocaleDateString()} —{" "}
                        {new Date(ord.endDate).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] text-muted-foreground block uppercase">
                        Total Amount
                      </span>
                      <span className="text-base font-bold text-foreground">
                        ৳{Number(ord.totalAmount).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
              {rentalList.length === 0 && (
                <div className="rounded-full bg-fog p-12 text-center text-muted-foreground">
                  No rental orders logged.
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 5: PLATFORM SETTINGS */}
        {activeTab === "settings" && (
          <AdminPlatformSettingsPage
            providers={userList.filter(
              (u: any) => String(u.role || "").toUpperCase() === "PROVIDER",
            )}
          />
        )}

        {/* TAB 4: CATEGORIES */}
        {activeTab === "categories" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Create Category Form */}
            <div className="lg:col-span-4">
              <Card className="rounded-none border-border bg-card p-6 shadow-xs space-y-4">
                <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground pb-2 border-b border-border flex items-center gap-1.5">
                  <FolderPlus className="h-4 w-4" /> Create New Category
                </h2>

                <form
                  onSubmit={handleCreateCategorySubmit}
                  className="space-y-4"
                >
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase text-muted-foreground">
                      Quick add
                    </label>
                    <div className="flex flex-wrap gap-1.5">
                      {suggestedCategories.map((cat) => {
                        const exists = categoryList.some(
                          (c: any) =>
                            String(c.name || "").toLowerCase() === cat.name.toLowerCase(),
                        );
                        return (
                          <button
                            key={cat.name}
                            type="button"
                            disabled={exists}
                            onClick={() => {
                              setNewCategoryName(cat.name);
                              setNewCategoryDesc(cat.description);
                            }}
                            className={`rounded-full border px-2.5 py-1 text-[10px] font-medium transition-colors ${
                              exists
                                ? "cursor-not-allowed border-border bg-muted text-muted-foreground opacity-60"
                                : "border-border bg-background text-foreground hover:border-forest hover:text-forest"
                            }`}
                            title={exists ? "Already exists" : `Use ${cat.name}`}
                          >
                            {exists ? "✓ " : "+ "}
                            {cat.name}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] uppercase text-muted-foreground">
                      Category Name
                    </label>
                    <Input
                      type="text"
                      placeholder="e.g., GYM, Camping"
                      value={newCategoryName}
                      onChange={(e) => setNewCategoryName(e.target.value)}
                      className="rounded-none border-border h-9 text-xs"
                      required
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] uppercase text-muted-foreground">
                      Description
                    </label>
                    <Input
                      type="text"
                      placeholder="Tents, sleeping bags and camp gear"
                      value={newCategoryDesc}
                      onChange={(e) => setNewCategoryDesc(e.target.value)}
                      className="rounded-none border-border h-9 text-xs"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] uppercase text-muted-foreground">
                      Upload Category Image
                    </label>
                    <Input
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        if (e.target.files && e.target.files[0]) {
                          setSelectedFile(e.target.files[0]);
                        }
                      }}
                      className="rounded-none border-border h-9 text-xs file:bg-primary file:text-primary-foreground file:border-0 file:text-[10px] file:uppercase file:px-2 file:h-full file:mr-2 cursor-pointer"
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmittingCat}
                    className="w-full rounded-none bg-primary text-primary-foreground hover:bg-primary/90 text-xs uppercase h-9 tracking-wider"
                  >
                    {isSubmittingCat ? "Creating..." : "Save Category"}
                  </Button>
                </form>
              </Card>
            </div>

            {/* Interactive Accordion Categories */}
            <div className="lg:col-span-8">
              <div className="space-y-3">
                <div className="border-b border-border pb-3 flex justify-between items-center">
                  <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground font-semibold flex items-center gap-1.5">
                    <Tag className="h-4 w-4" /> Interactive Category Directory (
                    {categoryList.length})
                  </h2>
                </div>

                {categoryList.map((cat: any) => {
                  const catId = cat.id || cat._id;
                  const isExpanded = !!expandedCategories[catId];
                  const items =
                    cat.gearItems ||
                    gearList.filter((g: any) => g.categoryId === catId);

                  return (
                    <div
                      key={catId}
                      className="bg-card border border-border transition-all shadow-xs"
                    >
                      <button
                        type="button"
                        onClick={() => toggleCategoryExpand(catId)}
                        className="w-full p-4 flex items-center justify-between text-left hover:bg-muted/50 transition-colors"
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-3">
                            <span className="font-bold text-foreground text-sm">
                              {cat.name}
                            </span>
                            <Badge className="rounded-none text-[9px] uppercase bg-muted text-foreground border border-border">
                              {items.length} Gear Item(s)
                            </Badge>
                          </div>
                          <p className="text-[11px] text-muted-foreground">
                            {cat.description || "No description provided."}
                          </p>
                        </div>

                        <div className="flex items-center gap-2 text-muted-foreground">
                          <span className="text-[10px] uppercase">
                            {isExpanded ? "Collapse" : "Expand"}
                          </span>
                          {isExpanded ? (
                            <ChevronUp className="h-4 w-4" />
                          ) : (
                            <ChevronDown className="h-4 w-4" />
                          )}
                        </div>
                      </button>

                      {isExpanded && (
                        <div className="px-4 pb-4 pt-2 border-t border-border bg-card space-y-2">
                          {items.length > 0 ? (
                            items.map((g: any) => (
                              <div
                                key={g.id}
                                onClick={() => openGearModal(g)}
                                className="bg-card border border-border p-3 flex items-center justify-between gap-4 shadow-2xs hover:border-primary cursor-pointer transition-all"
                              >
                                <div className="flex items-center gap-3 min-w-0">
                                  <div className="w-10 h-10 bg-muted border border-border shrink-0 overflow-hidden">
                                    <img
                                      src={
                                        g.images?.[0] ||
                                        "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=100&q=80"
                                      }
                                      alt={g.name}
                                      className="w-full h-full object-cover"
                                    />
                                  </div>
                                  <div className="min-w-0">
                                    <p className="text-[9px] uppercase tracking-widest text-muted-foreground">
                                      {g.brand || "Brand"}
                                    </p>
                                    <h4 className="text-xs font-medium text-foreground truncate">
                                      {g.name}
                                    </h4>
                                  </div>
                                </div>

                                <div className="flex items-center gap-4 shrink-0">
                                  <span className="font-bold text-foreground text-xs">
                                    ৳{g.pricePerDay}/day
                                  </span>
                                  <Badge
                                    variant="outline"
                                    className="rounded-none text-[9px] uppercase"
                                  >
                                    Stock: {g.quantity}
                                  </Badge>
                                </div>
                              </div>
                            ))
                          ) : (
                            <div className="py-6 text-center text-muted-foreground text-xs">
                              No gear items currently assigned to this category.
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}

                {categoryList.length === 0 && (
                  <div className="rounded-full bg-fog p-12 text-center text-muted-foreground">
                    No categories found.
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* 1. USER INSPECTION DETAIL MODAL */}
        <AnimatePresence>
          {selectedUser && (
          <AnimatedModal key="user" onClose={closeModal} overlayClassName="z-50">
            <div className="modal-content w-full max-w-lg border border-border bg-card p-8 rounded-[10px] shadow-2xl space-y-6 relative text-xs">
              <button
                type="button"
                onClick={closeModal}
                className="absolute top-6 right-6 text-muted-foreground hover:text-foreground transition-colors"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="border-b border-border pb-4 space-y-1">
                <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground block">
                  [ Account Record File ]
                </span>
                <h2 className="text-2xl font-normal text-foreground">
                  {selectedUser.name || "Unnamed Account"}
                </h2>
                <span className="text-[10px] text-muted-foreground block">
                  ID: {selectedUser.id}
                </span>
              </div>

              <div className="space-y-3 bg-card p-4 border border-border">
                <div className="flex justify-between items-center border-b border-border pb-2">
                  <span className="text-muted-foreground uppercase text-[10px] flex items-center gap-1.5">
                    <Mail className="h-3.5 w-3.5 text-muted-foreground" /> Email Address
                  </span>
                  <span className="font-semibold text-foreground">
                    {selectedUser.email}
                  </span>
                </div>

                <div className="flex justify-between items-center border-b border-border pb-2">
                  <span className="text-muted-foreground uppercase text-[10px] flex items-center gap-1.5">
                    <Shield className="h-3.5 w-3.5 text-muted-foreground" /> Account
                    Role
                  </span>
                  <Badge
                    variant="outline"
                    className="rounded-none text-[10px] uppercase"
                  >
                    {selectedUser.role || "CUSTOMER"}
                  </Badge>
                </div>

                <div className="flex justify-between items-center border-b border-border pb-2">
                  <span className="text-muted-foreground uppercase text-[10px] flex items-center gap-1.5">
                    <UserCheck className="h-3.5 w-3.5 text-muted-foreground" /> Active
                    Status
                  </span>
                  <Badge
                    variant={
                      selectedUser.activeStatus === "SUSPEND"
                        ? "destructive"
                        : "default"
                    }
                    className="rounded-none text-[10px] uppercase"
                  >
                    {selectedUser.activeStatus || "ACTIVE"}
                  </Badge>
                </div>

                <div className="flex justify-between items-center border-b border-border pb-2">
                  <span className="text-muted-foreground uppercase text-[10px] flex items-center gap-1.5">
                    <Phone className="h-3.5 w-3.5 text-muted-foreground" /> Phone
                    Contact
                  </span>
                  <span className="text-foreground">
                    {selectedUser.profile?.phone || "Not provided"}
                  </span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground uppercase text-[10px] flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-muted-foreground" /> Member
                    Since
                  </span>
                  <span className="text-foreground">
                    {selectedUser.createdAt
                      ? new Date(selectedUser.createdAt).toLocaleDateString()
                      : "N/A"}
                  </span>
                </div>
              </div>

              {selectedUser.profile?.bio && (
                <div className="space-y-1">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground block">
                    User Bio
                  </span>
                  <p className="p-3 bg-card border border-border text-foreground italic text-[11px]">
                    "{selectedUser.profile.bio}"
                  </p>
                </div>
              )}

              <div className="pt-2 border-t border-border flex justify-between items-center">
                <Button
                  size="sm"
                  variant={
                    selectedUser.activeStatus === "SUSPEND"
                      ? "default"
                      : "outline"
                  }
                  onClick={(e) => {
                    handleStatusToggle(
                      selectedUser.id,
                      selectedUser.activeStatus || "ACTIVE",
                      e,
                    );
                    closeModal();
                  }}
                  className={`rounded-none text-[10px] uppercase h-9 px-4 ${
                    selectedUser.activeStatus === "SUSPEND"
                      ? "bg-primary text-primary-foreground hover:bg-primary/90"
                      : "text-destructive border-destructive/25 hover:bg-destructive/10"
                  }`}
                >
                  {selectedUser.activeStatus === "SUSPEND"
                    ? "Activate Account"
                    : "Suspend Account"}
                </Button>

                <Button
                  onClick={closeModal}
                  className="rounded-none bg-primary text-primary-foreground hover:bg-primary/90 text-xs uppercase px-6 h-9"
                >
                  Close Record
                </Button>
              </div>
            </div>
          </AnimatedModal>
        )}

        {/* 2. RENTAL ORDER INSPECTION MODAL */}
          {selectedRental && (
          <AnimatedModal key="rental" onClose={closeModal} overlayClassName="z-50">
            <div className="modal-content w-full max-w-xl border border-border bg-card p-8 rounded-[10px] shadow-2xl space-y-6 relative text-xs">
              <button
                type="button"
                onClick={closeModal}
                className="absolute top-6 right-6 text-muted-foreground hover:text-foreground transition-colors"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="text-center border-b border-border pb-6 space-y-1">
                <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground block">
                  GearUp Administrator — Audit Statement
                </span>
                <h2 className="text-2xl font-normal tracking-tight text-foreground">
                  Rental Order #{selectedRental.id.slice(0, 8).toUpperCase()}
                </h2>
                <p className="text-xs text-muted-foreground">
                  Customer: {selectedRental.customer?.name} (
                  {selectedRental.customer?.email})
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 border-b border-border pb-6">
                <div>
                  <span className="text-muted-foreground block uppercase text-[10px]">
                    Rental Window:
                  </span>
                  <span className="font-semibold text-foreground block mt-0.5">
                    {new Date(selectedRental.startDate).toLocaleDateString()} —{" "}
                    {new Date(selectedRental.endDate).toLocaleDateString()}
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-muted-foreground block uppercase text-[10px]">
                    Fulfillment Status:
                  </span>
                  <Badge
                    variant="outline"
                    className="rounded-none text-xs uppercase px-2 py-0.5 mt-1"
                  >
                    {selectedRental.status}
                  </Badge>
                </div>
              </div>

              <div className="space-y-1.5 border border-border bg-fog/40 p-3">
                <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                  <span>Fulfillment Progress</span>
                  <span>{selectedRental.status}</span>
                </div>
                <WakeSlider
                  value={getFulfillmentProgress(selectedRental.status)}
                  min={0}
                  max={100}
                  bars={24}
                  height={32}
                  restHeight={8}
                  gap={3}
                  fillColor="var(--lime)"
                  trackColor="#e3e8da"
                  crestColor="#b8f28f"
                  showValue
                  formatValue={(v) => `${v}%`}
                  disabled
                  ariaLabel="Fulfillment Status Progress"
                />
              </div>

              {/* Itemized Manifest */}
              <div className="space-y-3">
                <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground block">
                  Order summary
                </span>
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {selectedRental.items?.map((item: any) => (
                    <div
                      key={item.id}
                      className="bg-card border border-border p-3 flex justify-between items-center"
                    >
                      <div>
                        <p className="font-medium text-foreground">
                          {item.gearItem?.name || "Equipment Item"}
                        </p>
                        <p className="text-[10px] text-muted-foreground">
                          Qty: {item.quantity} unit(s)
                        </p>
                      </div>
                      <span className="font-bold text-foreground">
                        ৳{Number(item.pricePerDay).toLocaleString()} / day
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-border pt-4 flex justify-between items-center">
                <div className="text-muted-foreground text-[11px] flex items-center gap-1">
                  <ShieldCheck className="h-3.5 w-3.5 text-muted-foreground" />
                  <span>Admin Verified Audit Log</span>
                </div>
                <div className="text-right">
                  <span className="text-muted-foreground text-[10px] block uppercase">
                    Total Valuation
                  </span>
                  <span className="text-lg font-bold text-foreground">
                    ৳{Number(selectedRental.totalAmount).toLocaleString()} BDT
                  </span>
                </div>
              </div>

              <div className="pt-2 border-t border-border flex justify-end">
                <Button
                  onClick={closeModal}
                  className="rounded-none bg-primary text-primary-foreground hover:bg-primary/90 text-xs uppercase px-6 h-9"
                >
                  Close Statement
                </Button>
              </div>
            </div>
          </AnimatedModal>
        )}

        {/* 3. GEAR ASSET INSPECTION MODAL */}
          {selectedGear && (
          <AnimatedModal key="gear" onClose={closeModal} overlayClassName="z-50">
            <div className="modal-content w-full max-w-xl border border-border bg-card p-8 rounded-[10px] shadow-2xl space-y-6 relative text-xs">
              <button
                type="button"
                onClick={closeModal}
                className="absolute top-6 right-6 text-muted-foreground hover:text-foreground transition-colors"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="border-b border-border pb-4 space-y-1">
                <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground block">
                  [ Equipment Spec Sheet ]
                </span>
                <h2 className="text-2xl font-normal text-foreground">
                  {selectedGear.name}
                </h2>
                <span className="text-[10px] text-muted-foreground block">
                  Asset ID: {selectedGear.id} • Brand: {selectedGear.brand}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="h-40 border border-border bg-card overflow-hidden">
                  <img
                    src={
                      selectedGear.images?.[0] ||
                      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=400&q=80"
                    }
                    alt={selectedGear.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="space-y-3 bg-card p-4 border border-border flex flex-col justify-center">
                  <div className="flex justify-between border-b border-border pb-2">
                    <span className="text-muted-foreground uppercase text-[10px]">
                      Daily Rate
                    </span>
                    <span className="font-bold text-foreground">
                      ৳{selectedGear.pricePerDay}
                    </span>
                  </div>
                  <div className="flex justify-between border-b border-border pb-2">
                    <span className="text-muted-foreground uppercase text-[10px]">
                      Security Deposit
                    </span>
                    <span className="font-bold text-foreground">
                      ৳{selectedGear.securityDeposit}
                    </span>
                  </div>
                  <div className="flex justify-between border-b border-border pb-2">
                    <span className="text-muted-foreground uppercase text-[10px]">
                      Stock Quantity
                    </span>
                    <span className="font-bold text-foreground">
                      {selectedGear.quantity} unit(s)
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground uppercase text-[10px]">
                      Asset Status
                    </span>
                    <Badge
                      variant="outline"
                      className="rounded-none text-[9px] uppercase"
                    >
                      {selectedGear.status}
                    </Badge>
                  </div>
                </div>
              </div>

              <div className="space-y-1">
                <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground block">
                  Description
                </span>
                <p className="p-3 bg-card border border-border text-foreground text-[11px] leading-relaxed">
                  {selectedGear.description || "No description provided."}
                </p>
              </div>

              <div className="pt-2 border-t border-border flex justify-end">
                <Button
                  onClick={closeModal}
                  className="rounded-none bg-primary text-primary-foreground hover:bg-primary/90 text-xs uppercase px-6 h-9"
                >
                  Close Spec Sheet
                </Button>
              </div>
            </div>
          </AnimatedModal>
        )}
        </AnimatePresence>
      </div>
    </div>
  );
}
