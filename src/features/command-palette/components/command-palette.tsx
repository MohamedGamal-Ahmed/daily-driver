"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Command } from "cmdk"
import { Calendar, FolderKanban, Timer, Plus, Zap } from "lucide-react"
import { DialogTitle } from "@/shared/ui/dialog"

export function CommandPalette() {
  const [open, setOpen] = useState(false)
  const router = useRouter()

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setOpen((o) => !o)
      }
    }

    document.addEventListener("keydown", down)
    return () => document.removeEventListener("keydown", down)
  }, [])

  const runCommand = (action: () => void) => {
    setOpen(false)
    action()
  }

  return (
    <Command.Dialog
      open={open}
      onOpenChange={setOpen}
      label="Command Menu"
      className="fixed top-1/2 left-1/2 z-50 w-full max-w-lg -translate-x-1/2 -translate-y-1/2 rounded-sm border border-app-border bg-bg-secondary shadow-2xl"
    >
      <DialogTitle className="sr-only">Command Palette</DialogTitle>
      <div className="flex items-center border-b border-app-border px-4">
        <Command.Input
          placeholder="Type a command or search..."
          className="flex h-12 w-full bg-transparent text-sm text-text-primary placeholder:text-text-tertiary focus:outline-none"
        />
      </div>
      <Command.List className="max-h-[300px] overflow-y-auto p-2">
        <Command.Empty className="py-6 text-center text-sm text-text-tertiary">
          No results found.
        </Command.Empty>

        <Command.Group heading="Navigation" className="text-[10px] font-mono uppercase tracking-wider text-text-tertiary px-2 py-1.5">
          <Command.Item
            onSelect={() => runCommand(() => router.push("/today"))}
            className="flex items-center gap-3 px-3 py-2 text-sm text-text-primary rounded-sm hover:bg-bg-tertiary cursor-pointer"
          >
            <Calendar className="w-4 h-4 text-text-secondary" />
            Go to Today&apos;s Plan
          </Command.Item>
          <Command.Item
            onSelect={() => runCommand(() => router.push("/projects"))}
            className="flex items-center gap-3 px-3 py-2 text-sm text-text-primary rounded-sm hover:bg-bg-tertiary cursor-pointer"
          >
            <FolderKanban className="w-4 h-4 text-text-secondary" />
            Go to Projects
          </Command.Item>
          <Command.Item
            onSelect={() => runCommand(() => router.push("/today/focus"))}
            className="flex items-center gap-3 px-3 py-2 text-sm text-text-primary rounded-sm hover:bg-bg-tertiary cursor-pointer"
          >
            <Timer className="w-4 h-4 text-text-secondary" />
            Go to Focus Timer
          </Command.Item>
        </Command.Group>

        <Command.Group heading="Actions" className="text-[10px] font-mono uppercase tracking-wider text-text-tertiary px-2 py-1.5 mt-2">
          <Command.Item
            onSelect={() => runCommand(() => router.push("/today/focus"))}
            className="flex items-center gap-3 px-3 py-2 text-sm text-text-primary rounded-sm hover:bg-bg-tertiary cursor-pointer"
          >
            <Zap className="w-4 h-4 text-app-accent" />
            Start Focus Timer
          </Command.Item>
          <Command.Item
            onSelect={() => runCommand(() => router.push("/projects"))}
            className="flex items-center gap-3 px-3 py-2 text-sm text-text-primary rounded-sm hover:bg-bg-tertiary cursor-pointer"
          >
            <Plus className="w-4 h-4 text-text-secondary" />
            New Task
          </Command.Item>
        </Command.Group>
      </Command.List>

      <div className="border-t border-app-border px-4 py-2 flex items-center justify-between">
        <span className="text-[10px] font-mono text-text-tertiary">
          Press Ctrl+K to toggle
        </span>
        <span className="text-[10px] font-mono text-text-tertiary">
          ESC to close
        </span>
      </div>
    </Command.Dialog>
  )
}
