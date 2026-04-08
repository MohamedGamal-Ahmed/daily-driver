"use client"

import { useState, useTransition, useEffect, useCallback } from "react"
import { createPortal } from "react-dom"
import { TODAY_STRINGS } from "@/shared/constants/strings"
import { addTaskToPlan } from "../actions/daily-plan.actions"

export interface PickerTask {
  id: string
  title: string
  priority: "LOW" | "MEDIUM" | "HIGH"
  estimatedMinutes: number | null
  project: {
    name: string
  }
}

interface TaskPickerModalProps {
  isOpen: boolean
  onClose: () => void
  availableTasks: PickerTask[]
  dailyPlanId: string
  nextOrder: number
}

function PriorityGroup({ 
  title, 
  tasks, 
  onSelect,
  isPending
}: { 
  title: string
  tasks: PickerTask[]
  onSelect: (taskId: string) => void
  isPending: boolean
}) {
  if (tasks.length === 0) return null

  return (
    <div className="mb-6">
      <h3 className="font-mono text-[10px] tracking-wider text-text-tertiary uppercase mb-3 px-2">
        {title}
      </h3>
      <div className="flex flex-col">
        {tasks.map(task => {
          let PriorityIcon = "○"
          let iconClass = "text-text-tertiary"
          if (task.priority === "HIGH") { PriorityIcon = "⚡"; iconClass = "text-app-accent" }
          else if (task.priority === "MEDIUM") { PriorityIcon = "◐"; iconClass = "text-text-secondary" }

          const estimate = task.estimatedMinutes 
            ? `${task.estimatedMinutes}m` 
            : TODAY_STRINGS.pickerModal.noEstimate

          return (
            <button
              key={task.id}
              onClick={() => onSelect(task.id)}
              disabled={isPending}
              className="group flex flex-col text-left py-3 px-2 hover:bg-bg-secondary transition-colors rounded-sm border-b border-app-border last:border-0 disabled:opacity-50"
            >
              <div className="flex items-center gap-2">
                <span className={`text-sm shrink-0 ${iconClass}`}>{PriorityIcon}</span>
                <span className="font-sans text-sm text-text-primary group-hover:text-white transition-colors truncate">
                  {task.title}
                </span>
              </div>
              <div className="font-mono text-[10px] text-text-tertiary mt-1 pl-6 tracking-wide">
                {task.project.name} <span className="opacity-50">·</span> {estimate}
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}

export function TaskPickerModal({ isOpen, onClose, availableTasks, dailyPlanId, nextOrder }: TaskPickerModalProps) {
  const [mounted, setMounted] = useState(false)
  const [search, setSearch] = useState("")
  const [isPending, startTransition] = useTransition()

  useEffect(() => {
    setMounted(true)
  }, [])

  const handleSelect = (taskId: string) => {
    startTransition(async () => {
      await addTaskToPlan({ dailyPlanId, taskId, order: nextOrder })
      onClose()
      setSearch("")
    })
  }

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === "Escape") onClose()
  }, [onClose])

  useEffect(() => {
    if (!isOpen) return
    document.addEventListener("keydown", handleKeyDown)
    document.body.style.overflow = "hidden"
    return () => {
      document.removeEventListener("keydown", handleKeyDown)
      document.body.style.overflow = ""
    }
  }, [isOpen, handleKeyDown])

  if (!mounted || !isOpen) return null

  const filtered = availableTasks.filter(t => 
    t.title.toLowerCase().includes(search.toLowerCase()) || 
    t.project.name.toLowerCase().includes(search.toLowerCase())
  )

  const highTasks = filtered.filter(t => t.priority === "HIGH")
  const medTasks = filtered.filter(t => t.priority === "MEDIUM")
  const lowTasks = filtered.filter(t => t.priority === "LOW")

  const modalContent = (
    <>
      <div
        className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        className="fixed left-1/2 top-1/2 z-[101] w-full max-w-2xl -translate-x-1/2 -translate-y-1/2 overflow-hidden border border-app-border bg-bg-secondary shadow-2xl animate-scale-in"
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-app-border px-6 py-4">
          <h2 className="font-mono text-xs uppercase tracking-widest text-text-secondary">
            {TODAY_STRINGS.pickerModal.title}
          </h2>
          <button 
            onClick={onClose}
            className="text-text-tertiary hover:text-text-primary transition-colors"
            aria-label={TODAY_STRINGS.pickerModal.closeAria}
          >
            <span className="font-mono text-lg leading-none">×</span>
          </button>
        </div>

        <div className="border-b border-app-border px-6 py-3">
          <input
            type="text"
            placeholder={TODAY_STRINGS.pickerModal.searchPlaceholder}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-transparent border border-app-border px-4 py-2 text-sm text-text-primary placeholder:text-text-tertiary focus:outline-none focus:border-app-accent transition-colors font-sans rounded-sm"
            autoFocus
          />
        </div>

        <div className="max-h-[60vh] overflow-y-auto px-6 py-4">
          {filtered.length === 0 ? (
            <p className="text-center font-mono text-xs text-text-tertiary mt-8">
              {TODAY_STRINGS.pickerModal.empty}
            </p>
          ) : (
            <>
              <PriorityGroup 
                title={TODAY_STRINGS.pickerModal.groups.HIGH} 
                tasks={highTasks} 
                onSelect={handleSelect}
                isPending={isPending}
              />
              <PriorityGroup 
                title={TODAY_STRINGS.pickerModal.groups.MEDIUM} 
                tasks={medTasks} 
                onSelect={handleSelect}
                isPending={isPending}
              />
              <PriorityGroup 
                title={TODAY_STRINGS.pickerModal.groups.LOW} 
                tasks={lowTasks} 
                onSelect={handleSelect}
                isPending={isPending}
              />
            </>
          )}
        </div>
      </div>
    </>
  )

  return createPortal(modalContent, document.body)
}
