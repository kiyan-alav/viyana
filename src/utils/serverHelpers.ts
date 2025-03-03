"use server"
import {cookies} from "next/headers";

export async function getUserData() {
    const accessToken = (await cookies()).get("accessToken")?.value;

    console.log("accessToken ==>", accessToken)

    if (!accessToken) {
        return null;
    }

    const res = await fetch("http://localhost:3002/api/auth/me", {
        credentials: "include",
    });
    const data = await res.json()

    console.log("res ==>", data)

    if (!res.ok) {
        return null;
    }

    return res.json();
}
