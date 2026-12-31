import { getBackendUrl } from "@/lib/backend-url";
import { cookies } from "next/headers";

export const getMe = async () => {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get("accessToken")?.value;

  if (!accessToken) return null;

  try {
    const res = await fetch(`${getBackendUrl()}/api/user/me`, {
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
