"use client"

import { type Variants, motion } from "framer-motion"
import { signInWithGoogle, signInAsGuest } from "@/features/auth/actions/sign-in"

// ─── Animation variants ────────────────────────────────────────────────────

const container: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.25,
    },
  },
}

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
    },
  },
}

const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      duration: 0.6,
      ease: "easeOut" as const,
    },
  },
}

// ─── Landing Page ──────────────────────────────────────────────────────────

export default function LandingPage() {
  return (
    <main className="relative flex min-h-dvh flex-col overflow-hidden bg-bg-primary">

      {/* ── Top editorial bar ─────────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="flex items-center justify-between px-8 py-5 md:px-12"
      >
        <span className="font-mono text-[10px] tracking-[0.2em] text-text-tertiary uppercase">
          Issue 001
        </span>
        <span className="font-mono text-[10px] tracking-[0.2em] text-text-tertiary uppercase">
          Early Access
        </span>
      </motion.div>

      {/* ── Thin rule ─────────────────────────────────────────────────────── */}
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ scaleX: 1, opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="h-px origin-left bg-app-border"
      />

      {/* ── Hero ──────────────────────────────────────────────────────────── */}
      <div className="flex flex-1 flex-col items-center justify-center px-8 py-16 md:px-12">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="w-full max-w-5xl"
        >

          {/* Eyebrow */}
          <motion.p
            variants={fadeIn}
            className="font-mono mb-8 text-[11px] tracking-[0.25em] text-text-tertiary uppercase"
          >
            Personal Productivity — For Developers
          </motion.p>

          {/* ── The title ────────────────────────────────────────────────── */}
          <motion.h1
            variants={fadeUp}
            className="font-display leading-[0.9] tracking-[-0.03em]"
            style={{
              fontSize: "clamp(72px, 12vw, 192px)",
              fontWeight: 300,
              color: "var(--text-primary)",
            }}
          >
            <span>daily</span>
            {/* The single accent — volcanic orange on the hyphen */}
            <span style={{ color: "var(--app-accent)" }}>-</span>
            <span>driver</span>
          </motion.h1>

          {/* ── Rule below title ──────────────────────────────────────────── */}
          <motion.div variants={fadeIn} className="mt-8 mb-8">
            <div className="h-px w-full bg-app-border" />
          </motion.div>

          {/* ── Tagline + CTA ─────────────────────────────────────────────── */}
          <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">

            <motion.p
              variants={fadeUp}
              className="max-w-sm text-base leading-relaxed text-text-secondary md:text-lg"
            >
              for developers who have too many projects
              <br />
              and not enough mornings
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-col items-start gap-3">
              <form action={signInWithGoogle}>
                <button
                  type="submit"
                  className="group relative inline-flex items-center gap-3 border border-text-tertiary px-8 py-4 text-sm tracking-[0.08em] text-text-secondary uppercase transition-all duration-300 hover:border-app-accent hover:text-text-primary"
                  style={{ fontWeight: 500 }}
                >
                  {/* Hover fill */}
                  <span
                    className="absolute inset-0 origin-left scale-x-0 bg-app-accent/5 transition-transform duration-300 group-hover:scale-x-100"
                    aria-hidden="true"
                  />
                  <span className="relative">Sign in with Google</span>
                  <span
                    className="relative transition-transform duration-300 group-hover:translate-x-1"
                    style={{ color: "var(--app-accent)" }}
                  >
                    →
                  </span>
                </button>
              </form>

              <form action={signInAsGuest}>
                <button
                  type="submit"
                  className="font-mono text-[11px] tracking-[0.15em] text-text-tertiary uppercase transition-colors duration-200 hover:text-text-secondary"
                >
                  Continue as guest
                </button>
              </form>
            </motion.div>

          </div>
        </motion.div>
      </div>

      {/* ── Bottom rule + version ─────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 1.2 }}
        className="flex items-center px-8 py-5 md:px-12"
      >
        <div className="h-px flex-1 bg-app-border" />
        <span className="font-mono px-4 text-[10px] tracking-[0.2em] text-text-tertiary uppercase">
          v0.1.0
        </span>
        <div className="h-px flex-1 bg-app-border" />
      </motion.div>

    </main>
  )
}
