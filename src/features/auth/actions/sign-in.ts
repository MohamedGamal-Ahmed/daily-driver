"use server"

import { signIn } from "@/shared/lib/auth"

export async function signInWithGoogle() {
  await signIn("google", { redirectTo: "/dashboard" })
}

export async function signInAsGuest() {
  await signIn("credentials", { redirectTo: "/dashboard" })
}
