import { auth } from "@/shared/lib/auth"
import Link from "next/link"
import { redirect } from "next/navigation"
import { SignOutButton } from "@/features/auth/components/sign-out-button"
import React from "react"
import { NavLink } from "./nav-link"
import { DASHBOARD_STRINGS, NAV_STRINGS } from "@/shared/constants/strings"

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await auth()
  if (!session?.user) redirect("/")

  // Derive initials for avatar
  const initials = session.user.name
    ? session.user.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .substring(0, 2)
        .toUpperCase()
    : "G"

  return (
    <div className="flex min-h-dvh w-full bg-bg-primary">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 z-40 flex h-dvh w-[240px] flex-col border-r border-app-border bg-bg-secondary/50 backdrop-blur-sm">
        {/* Header / Brand */}
        <div className="px-6 py-8">
          <Link href="/today" className="font-display text-2xl tracking-tight text-text-primary hover:opacity-80 transition-opacity">
            {DASHBOARD_STRINGS.appName}<span className="text-app-accent">-</span>{DASHBOARD_STRINGS.appSuffix}
          </Link>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-4 flex flex-col gap-1">
          <NavLink href="/today">{NAV_STRINGS.today}</NavLink>
          <NavLink href="/projects">{NAV_STRINGS.projects}</NavLink>

          <div
            className="flex items-center px-3 py-2 text-xs tracking-[0.1em] text-text-tertiary uppercase cursor-not-allowed opacity-50"
            title={NAV_STRINGS.statsComingSoon}
          >
            {NAV_STRINGS.stats}
          </div>
        </nav>

        {/* Footer / User Profile */}
        <div className="border-t border-app-border p-4">
          <div className="flex items-center gap-3">
            {/* Square avatar, no rounded-full */}
            <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center bg-app-border rounded-sm">
              <span className="font-mono text-xs text-text-primary">{initials}</span>
            </div>
            
            <div className="flex flex-1 flex-col overflow-hidden">
              <span className="truncate text-sm font-medium text-text-primary">
                {session.user.name || DASHBOARD_STRINGS.guest}
              </span>
              <SignOutButton />
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 pl-[240px]">
        {children}
      </main>
    </div>
  )
}
