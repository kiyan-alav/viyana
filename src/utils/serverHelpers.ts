"use server";
import { cookies } from "next/headers";

export async function getUserData() {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get("accessToken")?.value;

  if (!accessToken) {
    return null;
  }

  let res = await fetch(`${process.env.SERVER_API_URL}/api/auth/me`, {
    cache: "no-store",
    headers: {
      Cookie: cookieStore.toString(),
    },
  });

  if (res.status === 401) {
    const refreshRes = await fetch(
      `${process.env.SERVER_API_URL}/api/auth/refresh`,
      {
        method: "GET",
        cache: "no-store",
        headers: {
          Cookie: cookieStore.toString(),
        },
      }
    );

    if (!refreshRes.ok) {
      return null;
    }

    console.log("refreshRes ==>", refreshRes);
    res = await fetch(`${process.env.SERVER_API_URL}/api/auth/me`, {
      cache: "no-store",
      headers: {
        Cookie: cookieStore.toString(),
      },
    });

    if (!res.ok) {
      return null;
    }
  }

  return res.json();
}
