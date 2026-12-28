/**
 * Resizes an image Blob/File to fit within maxDimension while preserving transparency.
 */
async function resizeImageBlob(
  blob: Blob,
  maxDimension = 800,
  outputType: "image/png" | "image/jpeg" = "image/png",
): Promise<Blob> {
  const bitmap = await createImageBitmap(blob);
  const { width, height } = bitmap;

  if (width <= maxDimension && height <= maxDimension) {
    bitmap.close();
    return blob;
  }

  const scale = maxDimension / Math.max(width, height);
  const targetWidth = Math.round(width * scale);
  const targetHeight = Math.round(height * scale);

  const canvas = document.createElement("canvas");
  canvas.width = targetWidth;
  canvas.height = targetHeight;

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    bitmap.close();
    return blob;
  }

  ctx.drawImage(bitmap, 0, 0, targetWidth, targetHeight);
  bitmap.close();

  return new Promise((resolve) => {
    canvas.toBlob(
      (resized) => resolve(resized ?? blob),
      outputType,
      outputType === "image/jpeg" ? 0.9 : undefined,
    );
  });
}

/**
 * Removes the background from an image File in the browser using @imgly/background-removal
 * and returns a resized transparent PNG File.
 * Resizes the input before running the AI model so processing is ~10-20x faster.
 */
export async function removeImageBackground(file: File): Promise<File> {
  const { removeBackground } = await import("@imgly/background-removal");
  const downscaledInput = await resizeImageBlob(file, 800, "image/jpeg");
  const blob = await removeBackground(downscaledInput);
  const baseName = file.name.replace(/\.[^/.]+$/, "");
  return new File([blob], `${baseName}.png`, { type: "image/png" });
}
