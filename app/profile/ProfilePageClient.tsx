"use client";

import React, { useState, useEffect, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Upload, Shield, Mail, Sparkles, CheckCircle2 } from "lucide-react";
import { updateProfile } from "@/services/auth.service";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  profile?: {
    profilePhoto?: string;
    phone?: string;
    bio?: string;
  };
}

interface ProfilePageClientProps {
  user: User | null;
}

export default function ProfilePageClient({ user }: ProfilePageClientProps) {
  const router = useRouter();
  const [editedName, setEditedName] = useState(user?.name || "");
  const [editedBio, setEditedBio] = useState(user?.profile?.bio || "");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewProfilePhoto, setPreviewProfilePhoto] = useState(
    user?.profile?.profilePhoto || ""
  );
  const [isPending, startTransition] = useTransition();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  useEffect(() => {
    if (user) {
      setEditedName(user.name || "");
      setEditedBio(user.profile?.bio || "");
      setPreviewProfilePhoto(user.profile?.profilePhoto || "");
    }
  }, [user]);

  if (!user) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center bg-background">
        <div className="space-y-3 rounded-[10px] border border-border bg-card p-8 text-center">
          <h2 className="text-xl text-foreground">Access restricted</h2>
          <p className="text-sm text-muted-foreground">
            Please authenticate to view your profile.
          </p>
        </div>
      </div>
    );
  }

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setPreviewProfilePhoto(URL.createObjectURL(file));
    }
  };

  const handleSave = async () => {
    setErrorMessage(null);
    setSuccessMessage(null);

    startTransition(async () => {
      try {
        let photoUrl = user?.profile?.profilePhoto || "";

        if (selectedFile) {
          const formData = new FormData();
          formData.append("image", selectedFile);

          const apiKey = process.env.NEXT_PUBLIC_IMAGE_BB_API_KEY;
          if (!apiKey) {
            throw new Error("ImgBB API key is missing. Check your environment variables.");
          }

          const imgbbRes = await fetch(`https://api.imgbb.com/1/upload?key=${apiKey}`, {
            method: "POST",
            body: formData,
          });

          const imgbbData = await imgbbRes.json();
          if (!imgbbRes.ok || !imgbbData.success) {
            throw new Error(imgbbData.error?.message || "Failed to upload avatar to ImgBB.");
          }

          photoUrl = imgbbData.data.url;
        }

        const payload = {
          name: editedName,
          bio: editedBio,
          profilePhoto: photoUrl,
        };

        const result = await updateProfile(payload);

        if (result && !result.success) {
          throw new Error(result.message || "Failed to update profile.");
        }

        setSuccessMessage("Profile updated successfully.");
        router.refresh();
      } catch (err: any) {
        setErrorMessage(err.message || "An unexpected error occurred.");
      }
    });
  };

  const getInitials = (name: string) => {
    return (
      name
        ?.split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase() || "U"
    );
  };

  return (
    <div className="min-h-screen bg-background px-4 py-12 text-foreground selection:bg-lime selection:text-forest sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl space-y-8">
        {/* Header Section */}
        <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 md:flex-row md:items-end">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-fog px-3.5 py-1.5 text-xs font-semibold text-forest">
              <Sparkles className="h-3.5 w-3.5" />
              Account administration
            </div>
            <h1 className="text-4xl leading-[1.02] text-foreground">User profile &amp; settings</h1>
          </div>
        </div>

        {/* Feedback Banners */}
        {errorMessage && (
          <div className="flex items-center gap-2 rounded-[10px] border border-destructive/25 bg-destructive/10 p-4 text-sm text-destructive">
            <span className="font-semibold">Error:</span> {errorMessage}
          </div>
        )}

        {successMessage && (
          <div className="flex items-center gap-2 rounded-[10px] border border-forest/15 bg-linen p-4 text-sm text-forest">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>{successMessage}</span>
          </div>
        )}

        {/* Main Grid: Identity Overview vs Edit Form */}
        <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-12">
          {/* Left Column: Identity Card */}
          <div className="space-y-6 rounded-[10px] border border-border bg-card p-6 shadow-xs md:col-span-4">
            <div className="flex flex-col items-center space-y-4 text-center">
              <div className="relative flex h-28 w-28 items-center justify-center overflow-hidden rounded-[10px] bg-fog">
                {previewProfilePhoto ? (
                  <img
                    src={previewProfilePhoto}
                    alt={user.name || "User Avatar"}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <span className="text-2xl font-extrabold text-forest dark:text-lime">
                    {getInitials(user.name)}
                  </span>
                )}
              </div>

              <div className="w-full space-y-1">
                <h2 className="truncate text-lg font-bold tracking-tight text-foreground">
                  {user.name}
                </h2>
                <div className="flex items-center justify-center gap-1.5 truncate text-xs text-muted-foreground">
                  <Mail className="h-3.5 w-3.5 shrink-0" />
                  <span>{user.email}</span>
                </div>
              </div>

              <div className="flex w-full items-center justify-between border-t border-border pt-4 text-xs">
                <span className="text-muted-foreground">Access role</span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-fog px-3 py-1 font-semibold text-forest">
                  <Shield className="h-3 w-3" />
                  {user.role}
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Editing Form */}
          <div className="space-y-6 rounded-[10px] border border-border bg-card p-6 shadow-xs md:col-span-8 sm:p-8">
            <div className="border-b border-border pb-4">
              <h3 className="text-base font-semibold text-foreground">Edit credentials &amp; bio</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Update your display name, public biography, or upload a custom avatar.
              </p>
            </div>

            <div className="space-y-5">
              {/* Avatar Upload */}
              <div className="space-y-2">
                <label className="block text-xs font-medium uppercase tracking-[0.12em] text-muted-foreground">
                  Profile photograph
                </label>
                <div className="flex flex-wrap items-center gap-3">
                  <input
                    type="file"
                    accept="image/*"
                    id="profilePhotoUpload"
                    className="hidden"
                    onChange={handleImageChange}
                  />
                  <label
                    htmlFor="profilePhotoUpload"
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-border bg-fog px-4 py-2.5 text-xs font-semibold text-forest transition-colors hover:bg-linen"
                  >
                    <Upload className="h-3.5 w-3.5" /> Choose file
                  </label>
                  <span className="max-w-[240px] truncate text-xs text-muted-foreground">
                    {selectedFile ? selectedFile.name : "No new file chosen"}
                  </span>
                </div>
              </div>

              {/* Name Field */}
              <div className="space-y-2">
                <label className="block text-xs font-medium uppercase tracking-[0.12em] text-muted-foreground">
                  Full name
                </label>
                <Input
                  type="text"
                  className="h-11 w-full rounded-lg border-border bg-card text-sm text-foreground focus-visible:ring-primary"
                  value={editedName}
                  onChange={(e) => setEditedName(e.target.value)}
                />
              </div>

              {/* Bio Field */}
              <div className="space-y-2">
                <label className="block text-xs font-medium uppercase tracking-[0.12em] text-muted-foreground">
                  Professional biography
                </label>
                <textarea
                  className="w-full resize-none rounded-lg border border-border bg-card px-3 py-2.5 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  rows={4}
                  placeholder="Share a brief overview of your expertise or equipment interests..."
                  value={editedBio}
                  onChange={(e) => setEditedBio(e.target.value)}
                />
              </div>
            </div>

            {/* Action Bar */}
            <div className="flex items-center justify-end gap-3 border-t border-border pt-4">
              <Button
                className="h-11 px-8 text-sm font-semibold"
                onClick={handleSave}
                disabled={isPending}
              >
                {isPending && <Loader2 className="mr-2 h-3.5 w-3.5 animate-spin" />}
                Save changes
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
