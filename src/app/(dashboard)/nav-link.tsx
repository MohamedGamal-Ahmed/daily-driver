"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

export function NavLink({
  href,
  children,
}: {
  href: string
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const isActive = pathname === href || pathname.startsWith(href + "/")

  return (
    <Link
      href={href}
      className={`flex items-center px-3 py-2 text-xs tracking-[0.1em] uppercase transition-colors ${
        isActive
          ? "text-text-primary border-l-2 border-app-accent bg-app-accent/5"
          : "text-text-secondary hover:text-text-primary"
      }`}
    >
      {children}
    </Link>
  )
}
