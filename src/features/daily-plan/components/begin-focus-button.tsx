import Link from "next/link"
import { TODAY_STRINGS } from "@/shared/constants/strings"

export function BeginFocusButton() {
  return (
    <div className="mt-16 text-center animate-fade-in" style={{ animationDelay: '0.6s' }}>
      <div className="mb-10 h-px w-full bg-app-border" />
      <Link 
        href="/today/focus"
        className="inline-block border border-app-border px-8 py-4 font-mono text-xs tracking-[0.2em] uppercase text-text-primary hover:bg-app-accent hover:border-app-accent hover:text-white transition-all cursor-pointer rounded-sm"
      >
        {TODAY_STRINGS.focus.beginFocus}
      </Link>
    </div>
  )
}
