import { cookies } from "next/headers";

export async function getUserData() {
  const accessToken = (await cookies()).get("accessToken")?.value;

  if (!accessToken) {
    return null;
  }

  const res = await fetch("http://localhost:3000/api/auth/me", {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
    cache: "no-store",
  });

  if (!res.ok) {
    return null;
  }

  return res.json();
}
