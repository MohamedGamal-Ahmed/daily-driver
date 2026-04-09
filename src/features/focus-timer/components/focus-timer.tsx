"use client"

import { useEffect, useRef, useState, useCallback } from "react"
import { Play, Pause, Square } from "lucide-react"
import { endSession, startSession } from "../actions/focus-session.actions"
import { Textarea } from "@/shared/ui/textarea"

type TimerMode = "pomodoro" | "stopwatch"
type TimerState = "idle" | "running" | "paused"

type FocusTimerProps = {
  sessionId?: string | null
  activeTask?: { id: string; title: string } | null
  tasks: { id: string; title: string; projectName: string }[]
  onSessionEnd?: () => void
}

const POMODORO_FOCUS_MINUTES = 25
const POMODORO_BREAK_MINUTES = 5

export function FocusTimer({ sessionId: initialSessionId, activeTask: initialTask, tasks, onSessionEnd }: FocusTimerProps) {
  const [mode, setMode] = useState<TimerMode>("stopwatch")
  const [state, setState] = useState<TimerState>("idle")
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(initialTask?.id || null)
  const [elapsedSeconds, setElapsedSeconds] = useState(0)
  const [pomodorosCompleted, setPomodorosCompleted] = useState(0)
  const [isBreak, setIsBreak] = useState(false)
  const [showContextNote, setShowContextNote] = useState(false)
  const [contextNote, setContextNote] = useState("")
  const [currentSessionId, setCurrentSessionId] = useState<string | null>(initialSessionId ?? null)
  const [isDeepWork, setIsDeepWork] = useState(false)

  const intervalRef = useRef<NodeJS.Timeout | null>(null)
  const startTimeRef = useRef<number>(0)
  const audioContextRef = useRef<AudioContext | null>(null)

  const playNotificationSound = useCallback(() => {
    try {
      if (!audioContextRef.current) {
        audioContextRef.current = new AudioContext()
      }
      const ctx = audioContextRef.current
      const oscillator = ctx.createOscillator()
      const gainNode = ctx.createGain()

      oscillator.connect(gainNode)
      gainNode.connect(ctx.destination)

      oscillator.frequency.value = 800
      oscillator.type = "sine"

      gainNode.gain.setValueAtTime(0.3, ctx.currentTime)
      gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5)

      oscillator.start(ctx.currentTime)
      oscillator.stop(ctx.currentTime + 0.5)
    } catch {
      // Audio not available
    }
  }, [])

  const stopTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
  }, [])

  const handleStart = async () => {
    if (!selectedTaskId) return

    const res = await startSession({ taskId: selectedTaskId })
    if (res?.success && res.data) {
      setCurrentSessionId(res.data.id)
      startTimeRef.current = Date.now()
      setState("running")
      setElapsedSeconds(0)
    }
  }

  const handlePause = async () => {
    stopTimer()
    setShowContextNote(true)
    setState("paused")
  }

  const handleStop = async () => {
    stopTimer()
    setShowContextNote(true)
    setState("paused")
  }

  const handleSaveContext = async () => {
    if (currentSessionId) {
      await endSession({ sessionId: currentSessionId, statusNote: contextNote })
    }
    setShowContextNote(false)
    setContextNote("")
    setState("idle")
    setElapsedSeconds(0)
    setCurrentSessionId(null)
    setIsDeepWork(false)
    onSessionEnd?.()
  }

  const handleSkipBreak = () => {
    setIsBreak(false)
    setElapsedSeconds(0)
    setState("idle")
  }

  useEffect(() => {
    if (state === "running") {
      intervalRef.current = setInterval(() => {
        const elapsed = Math.floor((Date.now() - startTimeRef.current) / 1000)
        setElapsedSeconds(elapsed)

        if (elapsed >= 25 * 60) {
          setIsDeepWork(true)
        }

        if (mode === "pomodoro" && !isBreak) {
          const targetSeconds = POMODORO_FOCUS_MINUTES * 60
          if (elapsed >= targetSeconds) {
            playNotificationSound()
            setPomodorosCompleted((p) => p + 1)
            setIsBreak(true)
            setElapsedSeconds(0)
            startTimeRef.current = Date.now()
          }
        } else if (mode === "pomodoro" && isBreak) {
          const breakTarget = POMODORO_BREAK_MINUTES * 60
          if (elapsed >= breakTarget) {
            playNotificationSound()
            setIsBreak(false)
            setElapsedSeconds(0)
            startTimeRef.current = Date.now()
          }
        }
      }, 1000)
    }

    return () => stopTimer()
  }, [state, mode, isBreak, playNotificationSound, stopTimer])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }

  const pomodoroProgress = mode === "pomodoro" && !isBreak
    ? elapsedSeconds / (POMODORO_FOCUS_MINUTES * 60)
    : 0

  return (
    <div className="space-y-6">
      {/* Task Selector */}
      <div className="space-y-2">
        <label className="text-xs uppercase tracking-wider text-text-secondary font-mono">
          Task
        </label>
        <select
          value={selectedTaskId || ""}
          onChange={(e) => setSelectedTaskId(e.target.value || null)}
          disabled={state !== "idle"}
          className="w-full h-10 rounded-sm border border-app-border bg-bg-primary px-3 text-sm text-text-primary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-app-accent disabled:opacity-50"
        >
          <option value="">Select a task...</option>
          {tasks.map((task) => (
            <option key={task.id} value={task.id}>
              {task.title} ({task.projectName})
            </option>
          ))}
        </select>
      </div>

      {/* Mode Toggle */}
      <div className="flex gap-2">
        <button
          onClick={() => setMode("stopwatch")}
          className={`flex-1 py-2 text-xs font-mono uppercase tracking-wider rounded-sm transition-colors ${
            mode === "stopwatch"
              ? "bg-text-primary text-bg-primary"
              : "border border-app-border hover:bg-bg-secondary"
          }`}
        >
          Stopwatch
        </button>
        <button
          onClick={() => setMode("pomodoro")}
          className={`flex-1 py-2 text-xs font-mono uppercase tracking-wider rounded-sm transition-colors ${
            mode === "pomodoro"
              ? "bg-text-primary text-bg-primary"
              : "border border-app-border hover:bg-bg-secondary"
          }`}
        >
          Pomodoro
        </button>
      </div>

      {/* Timer Display */}
      <div className="relative flex items-center justify-center py-12">
        {/* Progress Ring for Pomodoro */}
        {mode === "pomodoro" && !isBreak && (
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 200 200">
            <circle
              cx="100"
              cy="100"
              r="80"
              fill="none"
              stroke="var(--app-border)"
              strokeWidth="4"
            />
            <circle
              cx="100"
              cy="100"
              r="80"
              fill="none"
              stroke="var(--app-accent)"
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray={`${2 * Math.PI * 80}`}
              strokeDashoffset={`${2 * Math.PI * 80 * (1 - pomodoroProgress)}`}
              transform="rotate(-90 100 100)"
              className="transition-all duration-1000"
            />
          </svg>
        )}

        <div className="relative z-10 text-center">
          {isBreak && mode === "pomodoro" && (
            <p className="text-xs font-mono text-terminal-green uppercase tracking-wider mb-2">
              Break Time
            </p>
          )}
          <p className={`font-mono text-5xl font-bold ${isDeepWork ? "text-deep-work" : "text-text-primary"}`}>
            {mode === "pomodoro" && !isBreak
              ? formatTime(POMODORO_FOCUS_MINUTES * 60 - elapsedSeconds)
              : formatTime(elapsedSeconds)}
          </p>
          {isDeepWork && (
            <span className="inline-block mt-2 px-2 py-1 text-[10px] font-mono uppercase tracking-wider bg-deep-work/20 text-deep-work rounded-sm">
              Deep Work
            </span>
          )}
        </div>
      </div>

      {/* Pomodoro Dots */}
      {mode === "pomodoro" && (
        <div className="flex justify-center gap-2">
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className={`w-2 h-2 rounded-full ${
                i < pomodorosCompleted % 4
                  ? "bg-app-accent"
                  : "bg-app-border"
              }`}
            />
          ))}
        </div>
      )}

      {/* Controls */}
      <div className="flex justify-center gap-4">
        {state === "idle" && (
          <button
            onClick={handleStart}
            disabled={!selectedTaskId}
            className="flex items-center gap-2 px-6 py-3 bg-text-primary text-bg-primary hover:bg-app-accent transition-colors rounded-sm disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Play className="w-4 h-4" />
            <span className="font-mono text-xs uppercase tracking-wider">
              {mode === "pomodoro" && pomodorosCompleted > 0 ? "Resume" : "Start"}
            </span>
          </button>
        )}

        {state === "running" && (
          <>
            <button
              onClick={handlePause}
              className="flex items-center gap-2 px-6 py-3 border border-app-border hover:bg-bg-secondary transition-colors rounded-sm"
            >
              <Pause className="w-4 h-4" />
              <span className="font-mono text-xs uppercase tracking-wider">Pause</span>
            </button>
            <button
              onClick={handleStop}
              className="flex items-center gap-2 px-6 py-3 bg-[#ef4444]/20 text-[#ef4444] hover:bg-[#ef4444]/30 transition-colors rounded-sm"
            >
              <Square className="w-4 h-4" />
              <span className="font-mono text-xs uppercase tracking-wider">Stop</span>
            </button>
          </>
        )}
      </div>

      {/* Context Note Modal */}
      {showContextNote && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="bg-bg-secondary border border-app-border rounded-sm p-6 w-full max-w-md mx-4 space-y-4">
            <h3 className="font-heading text-lg text-text-primary">Context Preservation</h3>
            <p className="text-sm text-text-secondary">
              Save a quick note about where you left off. This helps when you resume.
            </p>
            <Textarea
              value={contextNote}
              onChange={(e) => setContextNote(e.target.value)}
              placeholder="Where did you stop? What's the next step?"
              className="min-h-[100px] rounded-sm border-app-border bg-bg-primary text-text-primary"
            />
            <div className="flex gap-2">
              <button
                onClick={handleSaveContext}
                className="flex-1 py-3 bg-text-primary text-bg-primary hover:bg-app-accent transition-colors rounded-sm font-mono text-xs uppercase tracking-wider"
              >
                Save & End
              </button>
              {mode === "pomodoro" && !isBreak && (
                <button
                  onClick={handleSkipBreak}
                  className="px-4 py-3 border border-app-border hover:bg-bg-secondary transition-colors rounded-sm font-mono text-xs uppercase tracking-wider"
                >
                  Skip Break
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
