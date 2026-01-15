'use client'
import { TaskHeader } from './TaskHeader'
import { TaskContent } from './TaskContent'
import { TaskActions } from './TaskActions'

// Shared Badge Component
const UrgentBadge = () => (
  <div className="px-2.5 py-1 rounded-lg text-[8px] sm:text-[9px] font-black border flex items-center gap-1 transition-all bg-brand-state-danger/[0.05] text-brand-state-danger border-brand-state-danger uppercase tracking-wider">
    urgent
  </div>
)

export default function TaskCard(props: any) {
  const { isCompleted, isUrgent, onToggle, onEdit, onDelete, category } = props

  return (
    <div
      className={`group relative flex flex-col sm:flex-row items-start sm:items-center gap-4 p-5 lg:p-6 rounded-[24px] sm:rounded-[32px] border transition-all duration-300 overflow-hidden h-full select-none touch-manipulation ${
        isCompleted
          ? 'bg-gray-50/80 border-gray-100 opacity-80'
          : 'bg-white border-brand-border shadow-sm lg:hover:shadow-xl lg:hover:shadow-brand-teal/5 lg:hover:border-brand-teal/20'
      }`}
    >
      <TaskHeader
        isCompleted={isCompleted}
        isUrgent={isUrgent}
        onToggle={onToggle}
        category={category}
        UrgentBadge={UrgentBadge}
      />

      <TaskContent {...props} UrgentBadge={UrgentBadge} />

      <TaskActions
        isCompleted={isCompleted}
        onEdit={onEdit}
        onDelete={onDelete}
      />
    </div>
  )
}
