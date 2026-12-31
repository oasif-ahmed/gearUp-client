import { cookies } from "next/headers";

export const getMe = async () => {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get("accessToken")?.value;

  if (!accessToken) return null;

  const baseUrl = process.env.BACKEND_API_URL;
  if (!baseUrl) {
    console.error("BACKEND_API_URL is not configured.");
    return null;
  }

  try {
    const res = await fetch(`${baseUrl}/api/user/me`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
      cache: "no-store",
    });

    if (!res.ok) {
      console.error("GetMe failed:", res.status);
      return null;
    }

    const result = await res.json();
    return result.data.user ?? null;
  } catch (error) {
    console.error("Error fetching current user:", error);
    return null;
  }
};
