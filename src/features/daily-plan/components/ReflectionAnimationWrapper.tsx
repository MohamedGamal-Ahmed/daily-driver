"use client"

import { motion } from "framer-motion"
import { ReactNode } from "react"

interface ReflectionAnimationWrapperProps {
  children: ReactNode
}

export function ReflectionAnimationWrapper({ children }: ReflectionAnimationWrapperProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4, delay: 0.2 }}
    >
      {children}
    </motion.div>
  )
}
