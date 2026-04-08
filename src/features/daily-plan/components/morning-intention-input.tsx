"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { motion, AnimatePresence } from "framer-motion"
import { TODAY_STRINGS } from "@/shared/constants/strings"
import { setMorningIntentionSchema } from "../schemas/daily-plan.schemas"
import { saveMorningIntention } from "../actions/daily-plan.actions"
import { z } from "zod"

type FormValues = z.infer<typeof setMorningIntentionSchema>

interface MorningIntentionInputProps {
  dailyPlanId: string
  initialIntention?: string | null
}

export function MorningIntentionInput({ dailyPlanId, initialIntention }: MorningIntentionInputProps) {
  const [isSavedIndicatorVisible, setIsSavedIndicatorVisible] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [isFocused, setIsFocused] = useState(false)
  
  const form = useForm<FormValues>({
    resolver: zodResolver(setMorningIntentionSchema),
    defaultValues: {
      dailyPlanId,
      intention: initialIntention || "",
    },
  })

  async function handleSave() {
    const values = form.getValues()
    // Don't save if there's an error or value didn't change
    if (form.formState.errors.intention || values.intention === initialIntention || isSaving) return
    
    setIsSaving(true)
    try {
      const res = await saveMorningIntention(values)
      if (res?.success) {
        setIsSavedIndicatorVisible(true)
        setTimeout(() => setIsSavedIndicatorVisible(false), 1500)
      } else if (res?.error) {
        // Silent error for seamless UX, or console.error
        console.error(res.error)
      }
    } catch (e) {
      console.error(e)
    } finally {
      setIsSaving(false)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault()
      e.currentTarget.blur() // This triggers onBlur which triggers save
    }
  }

  return (
    <div className="mb-16 animate-slide-up" style={{ animationDelay: '0.3s' }}>
      <div className="mb-8 h-px w-full bg-app-border" />
      
      <div className="flex items-center justify-between mb-4">
        <label htmlFor="intention-input" className="font-mono text-xs tracking-[0.2em] text-text-tertiary">
          {TODAY_STRINGS.morningIntention.label}
        </label>
        <AnimatePresence>
          {isSavedIndicatorVisible && (
            <motion.span 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="text-app-accent font-bold"
            >
              ·
            </motion.span>
          )}
        </AnimatePresence>
      </div>
      
      <input
        {...form.register("intention")}
        id="intention-input"
        type="text"
        placeholder={TODAY_STRINGS.morningIntention.placeholder}
        onFocus={() => setIsFocused(true)}
        onBlur={() => {
          setIsFocused(false)
          handleSave()
        }}
        onKeyDown={handleKeyDown}
        className="w-full bg-transparent border-none p-0 text-xl md:text-2xl font-light text-text-primary placeholder:text-text-tertiary focus:outline-none focus:ring-0"
        autoComplete="off"
      />
      {form.formState.errors.intention && (
        <p className="font-mono text-[10px] text-red-500 mt-2">{form.formState.errors.intention.message}</p>
      )}
      <p className={`font-mono text-[10px] text-text-tertiary mt-3 transition-opacity duration-300 ${isFocused ? 'opacity-40' : 'opacity-100'}`}>
        {TODAY_STRINGS.intentionHelper}
      </p>
      
      <div className="mt-8 h-px w-full bg-app-border" />
    </div>
  )
}
