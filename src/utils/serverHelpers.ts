"use server"
import {cookies} from "next/headers";

export async function getUserData() {
    const accessToken = (await cookies()).get("accessToken")?.value;

    if (!accessToken) {
        return null;
    }

    const res = await fetch("http://localhost:3002/api/auth/me", {
        headers: {
            Authorization: `Bearer ${accessToken}`,
        },
        cache: "no-store",
    });

    console.log("res ==>", res)

    if (!res.ok) {
        return null;
    }

    return res.json();
}
