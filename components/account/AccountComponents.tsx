'use client'

import { ChevronRight, LucideIcon } from 'lucide-react'

interface SettingItemProps {
  icon: LucideIcon
  label: string
  value: string
  description?: string
  onClick: () => void
}

export const SettingItem = ({
  icon: Icon,
  label,
  value,
  description,
  onClick,
}: SettingItemProps) => (
  <button
    onClick={onClick}
    className="w-full flex items-center justify-between p-4 sm:p-5 lg:p-6 rounded-[24px] sm:rounded-[28px] transition-all duration-200 group border border-brand-border bg-white shadow-sm active:scale-[0.97] lg:hover:shadow-md lg:hover:bg-brand-teal/[0.02] min-w-0 text-left outline-none"
  >
    <div className="flex items-center gap-3 sm:gap-4 min-w-0 flex-1">
      <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-xl sm:rounded-2xl bg-brand-teal text-brand-lime flex items-center justify-center shrink-0 lg:group-hover:scale-105 transition-transform">
        <Icon size={18} className="lg:w-[20px]" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-[8px] lg:text-[10px] font-black uppercase tracking-[0.2em] text-brand-text-muted mb-0.5 sm:mb-1 truncate">
          {label}
        </p>
        <p className="text-sm lg:text-base font-black text-brand-text-primary truncate">
          {value}
        </p>
        {description && (
          <p className="text-[8px] lg:text-[10px] font-bold text-brand-text-muted mt-0.5 sm:mt-1 truncate">
            {description}
          </p>
        )}
      </div>
    </div>
    <ChevronRight
      size={18}
      className="text-brand-text-muted lg:group-hover:text-brand-teal shrink-0 ml-2"
    />
  </button>
)
