"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  ShieldCheck,
  Layers,
  PackageCheck,
  RotateCcw,
  ShoppingCart,
  Star,
  MessageSquare,
  Send,
  Pencil,
  Trash2,
  X,
  Check,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { toast } from "sonner";
import PeekRating from "@/components/react-bits/PeekRating";

export default function GearDetailsClient({
  gearItem,
  initialReviews = [],
  createReviewAction,
  updateReviewAction,
  deleteReviewAction,
}: {
  gearItem: any;
  initialReviews: any[];
  createReviewAction: (payload: any) => Promise<any>;
  updateReviewAction?: (reviewId: string, payload: any) => Promise<any>;
  deleteReviewAction?: (reviewId: string) => Promise<any>;
}) {
  const [selectedImage, setSelectedImage] = useState<string>(
    gearItem?.images?.[0] || "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80"
  );
  const [cartQuantity, setCartQuantity] = useState(0);

  // Reviews state
  const [reviews, setReviews] = useState<any[]>(initialReviews);
  const [rating, setRating] = useState<number>(5);
  const [comment, setComment] = useState<string>("");
  const [isSubmittingReview, setIsSubmittingReview] = useState<boolean>(false);

  // Edit review state
  const [editingReviewId, setEditingReviewId] = useState<string | null>(null);
  const [editRating, setEditRating] = useState<number>(5);
  const [editComment, setEditComment] = useState<string>("");
  const [isUpdatingReview, setIsUpdatingReview] = useState<boolean>(false);
  const [deletingReviewId, setDeletingReviewId] = useState<string | null>(null);

  useEffect(() => {
    if (gearItem?.images && gearItem.images.length > 0) {
      setSelectedImage(gearItem.images[0]);
    }
  }, [gearItem]);

  // Read current item's quantity from localStorage cart
  useEffect(() => {
    if (!gearItem?.id) return;
    try {
      const existingCart = JSON.parse(localStorage.getItem("gearup_cart") || "[]");
      const existingItem = Array.isArray(existingCart)
        ? existingCart.find((item: any) => item.gearItemId === gearItem.id)
        : null;
      setCartQuantity(Number(existingItem?.quantity) || 0);
    } catch {
      setCartQuantity(0);
    }
  }, [gearItem?.id]);

  const handleAddToCart = () => {
    try {
      const existingCart = JSON.parse(localStorage.getItem("gearup_cart") || "[]");
      if (!Array.isArray(existingCart)) {
        toast.error("Invalid cart data. Please refresh.");
        return;
      }

      const existingItem = existingCart.find((item: any) => item.gearItemId === gearItem.id);
      const currentQuantity = Number(existingItem?.quantity) || 0;
      const availableQuantity = Number(gearItem.quantity) || 0;

      if (gearItem.status !== "AVAILABLE" || currentQuantity >= availableQuantity) {
        toast.error("Not enough items available!");
        return;
      }

      if (existingItem) {
        existingItem.quantity = currentQuantity + 1;
      } else {
        existingCart.push({
          gearItemId: gearItem.id,
          quantity: 1,
          startDate: "",
          endDate: "",
        });
      }

      localStorage.setItem("gearup_cart", JSON.stringify(existingCart));
      setCartQuantity(currentQuantity + 1);
      toast.success(`${gearItem.name} added to your rental cart!`);
    } catch {
      toast.error("Failed to update cart storage.");
    }
  };

  // Create Review
  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim()) {
      toast.error("Please enter a review comment.");
      return;
    }

    setIsSubmittingReview(true);
    try {
      const payload = {
        gearItemId: gearItem.id,
        rating: Number(rating),
        comment,
      };

      const result = await createReviewAction(payload);
      if (result.success) {
        toast.success("Review posted successfully!");
        setReviews([result.data, ...reviews]);
        setComment("");
        setRating(5);
      } else {
        toast.error(result.message || "Failed to post review.");
      }
    } catch (err) {
      console.error(err);
      toast.error("An unexpected error occurred while posting review.");
    } finally {
      setIsSubmittingReview(false);
    }
  };

  // Start Editing Review
  const handleStartEdit = (review: any) => {
    setEditingReviewId(review.id);
    setEditRating(review.rating || 5);
    setEditComment(review.comment || "");
  };

  // Cancel Editing Review
  const handleCancelEdit = () => {
    setEditingReviewId(null);
    setEditRating(5);
    setEditComment("");
  };

  // Update Review
  const handleUpdateReview = async (reviewId: string) => {
    if (!editComment.trim()) {
      toast.error("Comment cannot be empty.");
      return;
    }

    if (!updateReviewAction) {
      toast.error("Update action is not provided.");
      return;
    }

    setIsUpdatingReview(true);
    try {
      const payload = {
        rating: Number(editRating),
        comment: editComment,
      };

      const result = await updateReviewAction(reviewId, payload);
      if (result.success) {
        toast.success("Review updated successfully!");
        setReviews((prev) =>
          prev.map((r) =>
            r.id === reviewId
              ? { ...r, rating: Number(editRating), comment: editComment, updatedAt: new Date().toISOString() }
              : r
          )
        );
        handleCancelEdit();
      } else {
        toast.error(result.message || "Failed to update review.");
      }
    } catch (err) {
      console.error(err);
      toast.error("An error occurred while updating the review.");
    } finally {
      setIsUpdatingReview(false);
    }
  };

  // Delete Review
  const handleDeleteReview = async (reviewId: string) => {
    if (!confirm("Are you sure you want to delete this review?")) return;

    if (!deleteReviewAction) {
      toast.error("Delete action is not provided.");
      return;
    }

    setDeletingReviewId(reviewId);
    try {
      const result = await deleteReviewAction(reviewId);
      if (result.success) {
        toast.success("Review deleted successfully!");
        setReviews((prev) => prev.filter((r) => r.id !== reviewId));
      } else {
        toast.error(result.message || "Failed to delete review.");
      }
    } catch (err) {
      console.error(err);
      toast.error("An error occurred while deleting the review.");
    } finally {
      setDeletingReviewId(null);
    }
  };

  if (!gearItem) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background p-4">
        <Card className="w-full max-w-md border-border text-center shadow-xs">
          <CardHeader className="space-y-2">
            <AlertCircle className="mx-auto h-10 w-10 text-destructive" />
            <CardTitle className="text-lg uppercase tracking-tight">Item Not Found</CardTitle>
            <CardDescription className="text-sm text-muted-foreground">
              The requested rental gear item could not be located.
            </CardDescription>
          </CardHeader>
          <CardFooter>
            <Button asChild size="sm" className="w-full">
              <Link href="/gear-items">Return to Gear Directory</Link>
            </Button>
          </CardFooter>
        </Card>
      </div>
    );
  }

  const images = gearItem.images?.length > 0 ? gearItem.images : [selectedImage];
  const specEntries = Object.entries(gearItem.specifications || {});
  const availableQuantity = Number(gearItem.quantity) || 0;
  const remainingQuantity = Math.max(0, availableQuantity - cartQuantity);
  const isOutOfStock = gearItem.status !== "AVAILABLE" || remainingQuantity <= 0;

  return (
    <div className="bg-background py-10 text-foreground">
      {/* Navigation Header */}
      <div className="mx-auto mb-8 max-w-6xl space-y-4 px-4">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link href="/">Home</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link href="/gear-items">Gear Items</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage className="max-w-[180px] truncate sm:max-w-none">
                {gearItem.name || "Gear Details"}
              </BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <div className="flex items-center justify-between border-b border-border pb-4">
          <Link
            href="/gear-items"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-forest"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to directory
          </Link>
          <span className="rounded-full bg-fog px-3 py-1 text-[11px] font-semibold text-forest">
            REF #{gearItem.id?.slice(-8) || "ITEM-001"}
          </span>
        </div>
      </div>

      <div className="mx-auto max-w-6xl space-y-8 px-4">
        {/* Hero Section */}
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Media Showcase */}
          <div className="flex flex-col justify-between rounded-[10px] border border-border bg-card p-4 shadow-xs sm:p-6 lg:col-span-7">
            <div className="relative mb-4 min-h-[380px] w-full flex-1 overflow-hidden rounded-lg bg-fog">
              {selectedImage ? (
                <img
                  src={selectedImage}
                  alt={gearItem.name || "Equipment Image"}
                  className="absolute inset-0 h-full w-full object-contain p-2"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-muted-foreground">
                  Loading Image...
                </div>
              )}
              <div className="absolute left-4 top-4 z-10 flex flex-wrap gap-2">
                <Badge className="bg-forest text-[10px] font-semibold text-lime">
                  {gearItem.category?.name || "Equipment"}
                </Badge>
                <Badge
                  className={`text-[10px] font-semibold ${
                    gearItem.status === "AVAILABLE"
                      ? "bg-lime text-forest"
                      : "bg-card text-muted-foreground"
                  }`}
                >
                  {gearItem.status}
                </Badge>
              </div>
            </div>

            {images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto border-t border-border pt-4">
                {images.map((img: string, i: number) => {
                  const isSelected = selectedImage === img;
                  return (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setSelectedImage(img)}
                      className={`relative h-16 w-16 shrink-0 overflow-hidden rounded-lg border transition-all ${
                        isSelected
                          ? "border-forest ring-2 ring-lime dark:border-lime"
                          : "border-border opacity-60 hover:opacity-100"
                      }`}
                    >
                      <img src={img} alt={`view-${i}`} className="h-full w-full object-cover" />
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Invoice Summary & Cart Action */}
          <div className="flex flex-col justify-between rounded-[10px] border border-border bg-card p-6 shadow-xs sm:p-8 lg:col-span-5">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-muted-foreground">
                <span className="uppercase tracking-[0.12em]">{gearItem.brand}</span>
                <span>•</span>
                <span>Condition: {gearItem.condition || "Standard"}</span>
              </div>
              <h1 className="text-3xl leading-[1.05] text-foreground sm:text-4xl">
                {gearItem.name}
              </h1>
              <p className="whitespace-pre-line border-b border-border pb-6 text-sm leading-relaxed text-muted-foreground">
                {gearItem.description}
              </p>
            </div>

            <div className="my-5 space-y-3 rounded-[10px] bg-fog p-5">
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <span>Daily rental fee</span>
                <span className="text-lg font-bold text-forest dark:text-lime">
                  ৳{gearItem.pricePerDay}
                </span>
              </div>
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>Security deposit (refundable)</span>
                <span className="font-medium text-foreground">৳{gearItem.securityDeposit}</span>
              </div>
              <div className="flex items-center justify-between border-t border-border pt-3 text-xs text-muted-foreground">
                <span>Inventory status</span>
                <span className="font-semibold text-foreground">
                  {remainingQuantity} units available
                </span>
              </div>
            </div>

            <div className="space-y-2 pt-2">
              <Button
                size="lg"
                onClick={handleAddToCart}
                disabled={isOutOfStock}
                className="flex h-12 w-full items-center justify-center gap-2 text-sm font-semibold"
              >
                <ShoppingCart className="h-4 w-4" />
                {isOutOfStock ? "Out of Stock" : `Add to Cart — ৳${gearItem.pricePerDay}/day`}
              </Button>
              <p className="text-center text-[11px] text-muted-foreground">
                Zero hidden fees. Deposit released upon return verification.
              </p>
            </div>
          </div>
        </div>

        {/* Technical Specs & Safeguards */}
        <div className="grid grid-cols-1 items-start gap-8 pt-4 md:grid-cols-12">
          <div className="flex flex-col rounded-[10px] border border-border bg-card p-6 shadow-xs sm:p-8 md:col-span-7">
            <h2 className="mb-5 flex shrink-0 items-center gap-2.5 border-b border-border pb-4 text-lg">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-lime text-forest">
                <Layers className="h-4 w-4" />
              </span>
              Technical specifications
            </h2>
            {specEntries.length > 0 ? (
              <div className="max-h-[420px] divide-y divide-border overflow-y-auto pr-2">
                {specEntries.map(([key, value]) => (
                  <div key={key} className="flex items-center justify-between gap-4 py-3">
                    <span className="text-sm capitalize text-muted-foreground">
                      {key.replace(/([A-Z])/g, " $1")}
                    </span>
                    <span className="text-right text-sm font-medium text-foreground">
                      {String(value)}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm italic text-muted-foreground">
                No extra technical parameters specified for this unit.
              </p>
            )}
          </div>

          <div className="rounded-[10px] border border-border bg-card p-6 shadow-xs sm:p-8 md:col-span-5">
            <h2 className="mb-5 flex items-center gap-2.5 border-b border-border pb-4 text-lg">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-lime text-forest">
                <ShieldCheck className="h-4 w-4" />
              </span>
              Terms &amp; safeguards
            </h2>
            <div className="space-y-4 text-sm text-muted-foreground">
              <div className="flex items-start gap-3">
                <PackageCheck className="mt-0.5 h-4 w-4 shrink-0 text-forest dark:text-lime" />
                <div>
                  <p className="mb-0.5 font-semibold text-foreground">Verified equipment</p>
                  <p className="text-xs leading-relaxed">
                    Inspected for standard operation in {gearItem.condition || "Standard"} state.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <RotateCcw className="mt-0.5 h-4 w-4 shrink-0 text-forest dark:text-lime" />
                <div>
                  <p className="mb-0.5 font-semibold text-foreground">Instant deposit settlement</p>
                  <p className="text-xs leading-relaxed">
                    Your ৳{gearItem.securityDeposit} deposit is securely held and refunded upon return.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* REVIEWS SECTION */}
        <div className="space-y-8 rounded-[10px] border border-border bg-card p-6 shadow-xs sm:p-8">
          <div className="flex items-center justify-between border-b border-border pb-4">
            <h2 className="flex items-center gap-2.5 text-lg">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-lime text-forest">
                <MessageSquare className="h-4 w-4" />
              </span>
              Customer reviews &amp; ratings ({reviews.length})
            </h2>
          </div>

          {/* Review Submission Form */}
          <form onSubmit={handleReviewSubmit} className="space-y-4 rounded-[10px] bg-fog p-5 sm:p-6">
            <h3 className="text-base font-semibold text-foreground">Write an equipment review</h3>

            <div className="flex items-end gap-3 text-sm">
              <span className="pb-1 text-xs font-medium uppercase tracking-[0.1em] text-muted-foreground">
                Rating
              </span>
              <PeekRating
                value={rating}
                onChange={setRating}
                count={5}
                shape="star"
                labels={["Poor", "Fair", "Good", "Great", "Superb"]}
                activeColor="var(--forest)"
                idleColor="#868685"
                tipColor="var(--forest)"
                tipTextColor="#fbfaf3"
                size={28}
                lift={7}
                magnify={1.15}
                popScale={1.3}
                showTip
                allowClear={false}
                ariaLabel="Your rating"
              />
            </div>

            <div className="space-y-1">
              <textarea
                rows={3}
                placeholder="Share your experience with this gear item..."
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                className="w-full rounded-lg border border-border bg-card p-3 text-sm focus:border-forest focus:outline-none"
                required
              />
            </div>

            <Button
              type="submit"
              disabled={isSubmittingReview}
              className="flex h-10 items-center gap-2 px-5 text-sm font-semibold"
            >
              <Send className="h-3.5 w-3.5" />
              {isSubmittingReview ? "Submitting..." : "Post review"}
            </Button>
          </form>

          {/* Reviews List with Inline Edit and Delete */}
          <div className="space-y-4">
            {reviews.length > 0 ? (
              reviews.map((rev: any) => {
                const isEditing = editingReviewId === rev.id;

                return (
                  <div key={rev.id} className="space-y-3 rounded-[10px] border border-border bg-background p-4 sm:p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-foreground">
                          {rev.customer?.name || "Verified Customer"}
                        </span>
                        {!isEditing && (
                          <div className="flex text-forest dark:text-lime">
                            {Array.from({ length: rev.rating || 5 }).map((_, i) => (
                              <Star key={i} className="h-3 w-3 fill-current" />
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="text-[11px] text-muted-foreground">
                          {new Date(rev.createdAt).toLocaleDateString()}
                        </span>

                        {/* Edit and Delete Actions */}
                        {!isEditing && (
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => handleStartEdit(rev)}
                              className="rounded-full p-1.5 text-muted-foreground transition-colors hover:bg-fog hover:text-foreground"
                              title="Edit Review"
                            >
                              <Pencil className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              disabled={deletingReviewId === rev.id}
                              onClick={() => handleDeleteReview(rev.id)}
                              className="rounded-full p-1.5 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
                              title="Delete Review"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Inline Edit Mode Form */}
                    {isEditing ? (
                      <div className="mt-2 space-y-3 rounded-lg border border-border bg-fog p-4">
                        <div className="flex items-end gap-2">
                          <span className="pb-1 text-[10px] font-medium uppercase tracking-[0.1em] text-muted-foreground">
                            Rating
                          </span>
                          <PeekRating
                            value={editRating}
                            onChange={setEditRating}
                            count={5}
                            shape="star"
                            labels={["Poor", "Fair", "Good", "Great", "Superb"]}
                            activeColor="var(--forest)"
                            idleColor="#868685"
                            tipColor="var(--forest)"
                            tipTextColor="#fbfaf3"
                            size={24}
                            lift={6}
                            magnify={1.15}
                            popScale={1.3}
                            showTip
                            allowClear={false}
                            ariaLabel="Edit rating"
                          />
                        </div>

                        <textarea
                          rows={2}
                          value={editComment}
                          onChange={(e) => setEditComment(e.target.value)}
                          className="w-full rounded-lg border border-border bg-card p-3 text-sm focus:border-forest focus:outline-none"
                        />

                        <div className="flex items-center justify-end gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={handleCancelEdit}
                            className="flex h-8 items-center gap-1 px-3 text-[11px] font-medium"
                          >
                            <X className="h-3 w-3" /> Cancel
                          </Button>
                          <Button
                            size="sm"
                            disabled={isUpdatingReview}
                            onClick={() => handleUpdateReview(rev.id)}
                            className="flex h-8 items-center gap-1 px-3 text-[11px] font-semibold"
                          >
                            <Check className="h-3.5 w-3.5" /> {isUpdatingReview ? "Saving..." : "Save changes"}
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <p className="text-sm leading-relaxed text-foreground">{rev.comment}</p>
                    )}
                  </div>
                );
              })
            ) : (
              <p className="py-8 text-center text-sm text-muted-foreground">
                No reviews yet for this item. Be the first to review!
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}