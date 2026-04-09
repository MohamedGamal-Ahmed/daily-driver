import { auth } from "@/shared/lib/auth"
import Link from "next/link"
import { redirect } from "next/navigation"
import { SignOutButton } from "@/features/auth/components/sign-out-button"
import React from "react"
import { NavLink } from "./nav-link"
import { DASHBOARD_STRINGS } from "@/shared/constants/strings"
import { CommandPalette } from "@/features/command-palette"
import { QuoteBanner } from "@/features/dashboard/components/quote-banner"
import { format } from "date-fns"
import { CheckSquare, Rss, BookOpen, PenTool } from "lucide-react"

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await auth()
  if (!session?.user) redirect("/")

  const formattedDate = format(new Date(), "EEEE, MMMM d")

  return (
    <div className="flex min-h-dvh w-full flex-col bg-bg-primary">
      {/* Quote Banner — fixed top */}
      <div className="fixed top-0 left-0 right-0 z-50">
        <QuoteBanner />
      </div>

      {/* Top Navbar — fixed below quote */}
      <header className="fixed top-[33px] left-0 right-0 z-40 flex h-14 items-center justify-between border-b border-app-border bg-bg-primary/95 px-8 backdrop-blur-sm">
        {/* Logo */}
        <Link href="/dashboard" className="font-display text-xl tracking-tight text-text-primary hover:opacity-80 transition-opacity flex items-center gap-2">
          <span className="text-app-accent font-mono">{">_"}</span>
          Daily Driver
        </Link>

        {/* Nav Links */}
        <nav className="flex items-center gap-1.5 ml-auto mr-8">
          <NavLink href="/projects" icon={<CheckSquare className="w-3.5 h-3.5 opacity-60" />}>Tasks</NavLink>
          <span className="text-text-tertiary mx-1.5">·</span>
          <NavLink href="#" disabled title="Coming soon" icon={<Rss className="w-3.5 h-3.5 opacity-60" />}>Feed</NavLink>
          <span className="text-text-tertiary mx-1.5">·</span>
          <NavLink href="#" disabled title="Coming soon" icon={<BookOpen className="w-3.5 h-3.5 opacity-60" />}>Review</NavLink>
          <span className="text-text-tertiary mx-1.5">·</span>
          <NavLink href="#" disabled title="Coming soon" icon={<PenTool className="w-3.5 h-3.5 opacity-60" />}>Journal</NavLink>
        </nav>

        {/* Right: Date + Ctrl+K */}
        <div className="flex items-center gap-6">
          <span className="text-xs font-mono text-text-tertiary">{formattedDate}</span>
          <button className="flex items-center justify-center px-1.5 py-0.5 text-[10px] font-mono tracking-wider bg-app-accent/10 text-app-accent rounded-sm border border-app-accent/20 transition-colors">
            Ctrl+K
          </button>
        </div>
      </header>

      {/* Main Content — offset for fixed quote (33px) + navbar (56px) = 89px */}
      <main className="flex-1 pt-[89px]">
        {children}
      </main>

      {/* Command Palette */}
      <CommandPalette />
    </div>
  )
}