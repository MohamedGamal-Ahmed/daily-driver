import Link from "next/link"
import { DASHBOARD_STRINGS } from "@/shared/constants/strings"

export default function NotFound() {
  return (
    <div className="flex min-h-dvh items-center justify-center bg-bg-primary text-text-primary">
      <div className="text-center">
        <h1 className="font-display text-7xl tracking-tight mb-4">{DASHBOARD_STRINGS.notFound.title}</h1>
        <p className="font-mono text-xs uppercase tracking-widest text-text-tertiary mb-8">
          {DASHBOARD_STRINGS.notFound.subtitle}
        </p>
        <Link
          href="/dashboard"
          className="font-mono text-xs uppercase tracking-wider text-text-secondary hover:text-app-accent transition-colors"
        >
          {DASHBOARD_STRINGS.notFound.backLink}
        </Link>
      </div>
    </div>
  )
}
