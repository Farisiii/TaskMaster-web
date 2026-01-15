'use client'
import { Check } from 'lucide-react'

export const TaskHeader = ({
  isCompleted,
  isUrgent,
  onToggle,
  category,
  UrgentBadge,
}: any) => (
  <>
    {/* Indicator Line */}
    <div
      className={`absolute left-0 top-0 bottom-0 w-1.5 transition-colors duration-500 ${
        isCompleted
          ? 'bg-gray-300'
          : isUrgent
          ? 'bg-brand-state-danger shadow-[2px_0_10px_rgba(251,113,133,0.3)]'
          : 'bg-brand-teal'
      }`}
    />

    {/* Checkbox Area & Urgent Mobile */}
    <div className="flex items-center justify-between w-full sm:w-auto shrink-0">
      <div className="flex items-center gap-4">
        <button
          onClick={(e) => {
            e.stopPropagation()
            onToggle()
          }}
          className={`w-7 h-7 rounded-xl border-2 flex items-center justify-center transition-all duration-200 active:scale-75 outline-none ${
            isCompleted
              ? 'bg-gray-200 border-gray-200 text-gray-500'
              : 'border-brand-teal/20 text-white bg-white lg:hover:border-brand-teal'
          }`}
        >
          {isCompleted ? (
            <Check size={16} strokeWidth={4} />
          ) : (
            <div
              className={`w-2 h-2 rounded-full bg-brand-teal transition-transform lg:group-hover:scale-150 ${
                isUrgent ? 'bg-brand-state-danger' : ''
              }`}
            />
          )}
        </button>

        {/* Category Mobile */}
        <span className="sm:hidden text-[9px] font-black tracking-[0.2em] uppercase text-brand-teal/40 italic">
          {category}
        </span>
      </div>

      {/* Urgent Badge - Pojok Kanan Mobile */}
      {!isCompleted && isUrgent && (
        <div className="sm:hidden">
          <UrgentBadge />
        </div>
      )}
    </div>
  </>
)
