"use client"

import { signOut } from "next-auth/react"
import { COMMON_STRINGS } from "@/shared/constants/strings"

export function SignOutButton() {
  return (
    <button
      onClick={() => signOut({ callbackUrl: "/" })}
      className="font-mono text-[10px] uppercase tracking-wider text-text-secondary hover:text-app-accent transition-colors text-left"
    >
      {COMMON_STRINGS.signOut}
    </button>
  )
}
