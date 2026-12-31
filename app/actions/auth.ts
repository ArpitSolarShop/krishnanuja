"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  ADMIN_COOKIE_NAME,
  createAdminSessionToken,
} from "@/lib/server/auth";

export async function login(formData: FormData) {
  const passcode = formData.get("passcode");
  const expected = process.env.ADMIN_PASSWORD;

  if (!expected || typeof passcode !== "string" || passcode.length === 0) {
    return { error: "Admin login is not configured or passcode is missing." };
  }

  // Constant-length comparison via Web Crypto SHA-256 digest
  const enc = new TextEncoder();
  const [a, b] = await Promise.all([
    crypto.subtle.digest("SHA-256", enc.encode(passcode)),
    crypto.subtle.digest("SHA-256", enc.encode(expected)),
  ]);
  const bytesA = new Uint8Array(a);
  const bytesB = new Uint8Array(b);
  let diff = 0;
  for (let i = 0; i < bytesA.length; i++) {
    diff |= bytesA[i] ^ bytesB[i];
  }

  if (diff === 0) {
    const token = await createAdminSessionToken();
    (await cookies()).set(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7, // 1 week
      path: "/",
    });

    redirect("/admin");
  }

  return { error: "Invalid passcode" };
}

export async function logout() {
  (await cookies()).delete(ADMIN_COOKIE_NAME);
  redirect("/login");
}
