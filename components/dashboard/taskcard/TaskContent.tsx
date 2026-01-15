'use client'
import { Calendar, Clock, Hash } from 'lucide-react'

export const TaskContent = ({
  title,
  category,
  date,
  time,
  tags,
  isCompleted,
  isUrgent,
  UrgentBadge,
}: any) => (
  <div className="flex-1 min-w-0 w-full flex flex-col gap-3">
    <div>
      {/* Category Desktop */}
      <div className="hidden sm:flex items-center gap-3 mb-1">
        <span
          className={`text-[9px] lg:text-[10px] font-black tracking-[0.3em] uppercase italic ${
            isCompleted
              ? 'text-gray-400'
              : 'text-brand-teal/40 group-hover:text-brand-teal/70'
          }`}
        >
          {category}
        </span>
        {!isCompleted && isUrgent && <UrgentBadge />}
      </div>

      <h3
        className={`font-black text-base lg:text-xl leading-tight transition-all tracking-tight ${
          isCompleted ? 'line-through text-gray-400' : 'text-brand-text-primary'
        } line-clamp-2 sm:truncate`}
      >
        {title}
      </h3>
    </div>

    {/* Meta & Tags */}
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
        <div className="flex items-center gap-1.5 text-[10px] sm:text-xs font-bold uppercase tracking-wide text-brand-text-secondary/60">
          <Calendar size={13} className="text-brand-teal/40" />
          <span>{date}</span>
        </div>
        {time && (
          <div className="flex items-center gap-1.5 text-[10px] sm:text-xs font-bold uppercase tracking-wide text-brand-text-secondary/60">
            <Clock size={13} className="text-brand-teal/40" />
            <span>{time}</span>
          </div>
        )}
      </div>
      <div className="flex gap-1.5 flex-wrap">
        {tags.map((tag: string) => (
          <span
            key={tag}
            className={`px-2.5 py-1 rounded-lg text-[8px] sm:text-[9px] font-black border flex items-center gap-1 transition-all ${
              isCompleted
                ? 'bg-gray-100 text-gray-400 border-gray-200'
                : 'bg-brand-teal/[0.03] text-brand-teal border-brand-teal/10'
            }`}
          >
            <Hash size={8} strokeWidth={4} className="opacity-40" /> {tag}
          </span>
        ))}
      </div>
    </div>
  </div>
)
