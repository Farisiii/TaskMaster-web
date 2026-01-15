'use client'

export default function EmptyTaskState() {
  return (
    <div className="flex flex-col items-center justify-center py-16 lg:py-24 text-center px-6 select-none animate-in fade-in zoom-in duration-500">
      {/* Icon */}
      <div className="w-16 h-16 lg:w-20 lg:h-20 bg-brand-teal/5 rounded-[28px] lg:rounded-[32px] flex items-center justify-center text-brand-teal/20 mb-6 italic font-black text-3xl lg:text-4xl shadow-inner border border-brand-teal/5">
        ?
      </div>

      {/* Main Text */}
      <p className="text-brand-text-primary font-black uppercase italic tracking-tighter text-lg lg:text-xl mb-1.5 leading-none">
        No tasks found
      </p>

      {/* Sub Text */}
      <p className="text-brand-text-muted text-[10px] lg:text-[11px] font-bold uppercase tracking-[0.15em] lg:tracking-[0.2em] max-w-[240px] leading-relaxed opacity-80">
        Try adjusting your filters <br className="hidden sm:block" /> or search
        terms
      </p>
      <div className="mt-8 flex items-center gap-2 opacity-20">
        <div className="w-8 h-px bg-brand-teal" />
        <div className="w-1.5 h-1.5 rounded-full bg-brand-teal" />
        <div className="w-8 h-px bg-brand-teal" />
      </div>
    </div>
  )
}
