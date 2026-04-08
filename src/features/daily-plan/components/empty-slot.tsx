import { TODAY_STRINGS } from "@/shared/constants/strings"

interface EmptySlotProps {
  order: number
  onClick: () => void
}

export function EmptySlot({ order, onClick }: EmptySlotProps) {
  const orderString = String(order).padStart(2, '0') + "."

  return (
    <div 
      onClick={onClick}
      className="flex items-start gap-4 py-3 cursor-pointer group"
    >
      <div className="font-mono text-sm text-text-tertiary shrink-0 pt-0.5 select-none w-8 group-hover:text-text-secondary transition-colors">
        {orderString}
      </div>
      <div className="flex-1">
        <p className="font-sans text-lg text-text-tertiary group-hover:text-text-secondary transition-colors">
          + {TODAY_STRINGS.focus.emptySlot}
        </p>
      </div>
    </div>
  )
}
