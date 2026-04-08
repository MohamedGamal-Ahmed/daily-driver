import { auth } from "@/shared/lib/auth"
import { redirect } from "next/navigation"

export default async function DashboardPage() {
  const session = await auth()
  if (!session?.user) redirect("/")

  return (
    <main className="flex min-h-dvh flex-col items-start justify-center px-8 py-16 md:px-12">
      <div className="w-full max-w-5xl">
        {/* ── Top rule ──────────────────────────────────────────────────── */}
        <div className="mb-16 h-px w-full bg-app-border" />

        {/* ── Greeting ──────────────────────────────────────────────────── */}
        <p className="font-mono mb-4 text-[11px] tracking-[0.25em] text-text-tertiary uppercase">
          Good morning
        </p>
        <h1
          className="font-display leading-[0.9] tracking-[-0.03em] text-text-primary"
          style={{
            fontSize: "clamp(48px, 7vw, 112px)",
            fontWeight: 300,
          }}
        >
          {session.user.name?.split(" ")[0] ?? "there"}
          <span style={{ color: "var(--app-accent)" }}>.</span>
        </h1>

        {/* ── Rule ──────────────────────────────────────────────────────── */}
        <div className="mt-12 h-px w-full bg-app-border" />

        <p className="mt-6 font-mono text-[11px] tracking-[0.2em] text-text-tertiary uppercase">
          Dashboard — coming soon
        </p>
      </div>
    </main>
  )
}
