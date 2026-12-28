/**
 * Removes the background from an image File in the browser using @imgly/background-removal
 * and returns a transparent PNG File.
 */
export async function removeImageBackground(file: File): Promise<File> {
  const { removeBackground } = await import("@imgly/background-removal");
  const blob = await removeBackground(file);
  const baseName = file.name.replace(/\.[^/.]+$/, "");
  return new File([blob], `${baseName}.png`, { type: "image/png" });
}
