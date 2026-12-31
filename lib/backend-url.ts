// Local dev uses BACKEND_API_URL from .env.local; production falls back to the deployed backend.
export function getBackendUrl(): string {
  return (
    process.env.BACKEND_API_URL || "https://gear-up-ivory-nine.vercel.app"
  ).replace(/\/+$/, "");
}
