"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import { Play, Square, Clock, Timer } from "lucide-react"

type FocusSessionCardProps = {
  tasks: { id: string; title: string; projectName: string }[]
}

type TimerMode = "pomodoro" | "stopwatch"
type TimerState = "idle" | "running" | "paused"

const POMODORO_MINUTES = 25

export function FocusSessionCard({ tasks }: FocusSessionCardProps) {
  const [mode, setMode] = useState<TimerMode>("pomodoro")
  const [timerState, setTimerState] = useState<TimerState>("idle")
  const [selectedTaskId, setSelectedTaskId] = useState<string>(tasks[0]?.id || "")
  const [elapsedSeconds, setElapsedSeconds] = useState(0)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)
  const startTimeRef = useRef<number>(0)

  const selectedTask = tasks.find((t) => t.id === selectedTaskId)

  const stopInterval = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
  }, [])

  const handleStart = () => {
    if (!selectedTaskId) return
    startTimeRef.current = Date.now()
    setTimerState("running")
    setElapsedSeconds(0)
  }

  const handleStop = () => {
    stopInterval()
    setTimerState("idle")
    setElapsedSeconds(0)
  }

  useEffect(() => {
    if (timerState === "running") {
      intervalRef.current = setInterval(() => {
        const elapsed = Math.floor((Date.now() - startTimeRef.current) / 1000)
        setElapsedSeconds(elapsed)
      }, 1000)
    }
    return () => stopInterval()
  }, [timerState, stopInterval])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }

  const displayTime =
    mode === "pomodoro" && timerState === "running"
      ? formatTime(Math.max(0, POMODORO_MINUTES * 60 - elapsedSeconds))
      : formatTime(elapsedSeconds)

  return (
    <div className="dashboard-card relative overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="dashboard-card-title">
          <Clock className="w-3.5 h-3.5 inline-block mr-1.5 opacity-60" />
          Focus Session
        </h3>
        {timerState === "running" && (
          <span className="inline-flex items-center gap-1 text-[10px] font-mono text-terminal-green uppercase tracking-wider">
            <span className="w-1.5 h-1.5 rounded-full bg-terminal-green animate-pulse" />
            Active
          </span>
        )}
      </div>

      {/* Mode Toggle */}
      <div className="flex gap-1.5 mb-4">
        <button
          onClick={() => setMode("pomodoro")}
          disabled={timerState !== "idle"}
          className={`flex-1 flex items-center justify-center gap-1.5 py-2 text-[10px] font-mono uppercase tracking-wider rounded-sm transition-all ${
            mode === "pomodoro"
              ? "bg-app-accent text-white"
              : "border border-app-border text-text-secondary hover:text-text-primary hover:border-text-tertiary"
          } disabled:opacity-50`}
        >
          <span className="text-[14px]">🍅</span>
          Pomodoro
        </button>
        <button
          onClick={() => setMode("stopwatch")}
          disabled={timerState !== "idle"}
          className={`flex-1 flex items-center justify-center gap-1.5 py-2 text-[10px] font-mono uppercase tracking-wider rounded-sm transition-all ${
            mode === "stopwatch"
              ? "bg-app-accent text-white"
              : "border border-app-border text-text-secondary hover:text-text-primary hover:border-text-tertiary"
          } disabled:opacity-50`}
        >
          <Clock className="w-3 h-3" />
          Stopwatch
        </button>
      </div>

      {/* Task Selector */}
      <div className="mb-5">
        <select
          value={selectedTaskId}
          onChange={(e) => setSelectedTaskId(e.target.value)}
          disabled={timerState !== "idle"}
          className="w-full h-9 rounded-sm border border-app-border bg-bg-primary px-2 text-xs text-text-primary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-app-accent disabled:opacity-50 appearance-none"
        >
          <option value="">Select task...</option>
          {tasks.map((task) => (
            <option key={task.id} value={task.id}>
              {task.title} – {task.projectName}
            </option>
          ))}
        </select>
      </div>

      {/* Timer Display */}
      <div className="flex flex-col items-center py-6">
        <span className={`font-mono text-4xl font-bold tracking-tight ${timerState === "running" ? "text-app-accent" : "text-text-primary"}`}>
          {displayTime}
        </span>
        {selectedTask && timerState === "idle" && (
          <span className="text-[10px] font-mono text-text-tertiary mt-2 tracking-wider">
            {selectedTask.title}
          </span>
        )}
      </div>

      {/* Controls */}
      <div className="flex justify-center">
        {timerState === "idle" ? (
          <button
            onClick={handleStart}
            disabled={!selectedTaskId}
            className="flex items-center gap-2 px-6 py-2.5 bg-terminal-green text-bg-primary hover:brightness-110 text-xs font-mono uppercase tracking-wider rounded-sm disabled:opacity-30 disabled:cursor-not-allowed transition-all"
          >
            <Play className="w-3.5 h-3.5" />
            Start
          </button>
        ) : (
          <button
            onClick={handleStop}
            className="flex items-center gap-2 px-6 py-2.5 bg-[#ef4444]/20 text-[#ef4444] hover:bg-[#ef4444]/30 text-xs font-mono uppercase tracking-wider rounded-sm transition-colors"
          >
            <Square className="w-3.5 h-3.5" />
            Stop
          </button>
        )}
      </div>
    </div>
  )
}