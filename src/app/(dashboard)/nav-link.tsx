"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

export function NavLink({
  href,
  children,
  icon,
  disabled = false,
  title,
}: {
  href: string
  children: React.ReactNode
  icon?: React.ReactNode
  disabled?: boolean
  title?: string
}) {
  const pathname = usePathname()
  const isActive = !disabled && (pathname === href || pathname.startsWith(href + "/"))

  const content = (
    <>
      {icon}
      {children}
    </>
  )

  if (disabled) {
    return (
      <span
        className="flex items-center gap-1.5 px-2 py-1 text-xs tracking-[0.1em] uppercase text-text-tertiary cursor-not-allowed opacity-50 transition-colors"
        title={title || "Coming soon"}
      >
        {content}
      </span>
    )
  }

  return (
    <Link
      href={href}
      className={`flex items-center gap-1.5 px-2 py-1 text-xs tracking-[0.1em] uppercase transition-colors ${
        isActive
          ? "text-text-primary font-medium"
          : "text-text-secondary hover:text-text-primary"
      }`}
    >
      {content}
    </Link>
  )
}
