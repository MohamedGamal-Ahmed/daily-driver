"use client"

import { useState } from "react"
import { TODAY_STRINGS } from "@/shared/constants/strings"
import { MaxTasksStepper } from "./max-tasks-stepper"
import { PlanItemRow } from "./plan-item-row"
import { EmptySlot } from "./empty-slot"
import { TaskPickerModal, PickerTask } from "./task-picker-modal"

interface PlanItem {
  id: string
  order: number
  carriedOverToNextDay: boolean
  taskId: string
  task: {
    title: string
    priority: "LOW" | "MEDIUM" | "HIGH"
    status: "TODO" | "IN_PROGRESS" | "DONE"
    project: {
      name: string
    }
  }
}

interface TodaysFocusProps {
  dailyPlanId: string
  maxTasks: number
  items: PlanItem[]
  availableTasks: PickerTask[]
}

export function TodaysFocus({ dailyPlanId, maxTasks, items, availableTasks }: TodaysFocusProps) {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [clickedSlotOrder, setClickedSlotOrder] = useState<number>(1)

  const handleEmptySlotClick = (order: number) => {
    setClickedSlotOrder(order)
    setIsModalOpen(true)
  }

  // Generate slots array [1..maxTasks]
  const slots = Array.from({ length: maxTasks }, (_, i) => i + 1)

  return (
    <div className="pl-8 animate-slide-up" style={{ animationDelay: '0.4s' }}>
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-mono text-xs tracking-[0.2em] text-text-tertiary">
          {TODAY_STRINGS.focus.title}
        </h2>
        <MaxTasksStepper 
          dailyPlanId={dailyPlanId} 
          currentMax={maxTasks} 
          itemCount={items.length} 
        />
      </div>

      <div className="flex flex-col gap-1">
        {slots.map(order => {
          const item = items.find(i => i.order === order)
          
          if (item) {
            return <PlanItemRow key={item.id} item={item} />
          } else {
            // Find the "True" next order slot (we only want one clickable '+' slot after the last item)
            // Actually, showing all empty slots is fine, but visually it's cleaner to show empty slots sequentially
            // Wait, the design says "02. + Pick a task", "03. + Pick a task". So all empty slots are clickable.
            return (
              <EmptySlot 
                key={`empty-${order}`} 
                order={order} 
                onClick={() => handleEmptySlotClick(order)} 
              />
            )
          }
        })}
      </div>

      <TaskPickerModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        availableTasks={availableTasks}
        dailyPlanId={dailyPlanId}
        nextOrder={clickedSlotOrder}
      />
    </div>
  )
}
