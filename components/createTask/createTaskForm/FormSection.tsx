'use client'

export const FormLabel = ({
  children,
  extra,
}: {
  children: React.ReactNode
  extra?: string
}) => (
  <div className="flex justify-between items-center mb-4">
    <label className="text-[11px] md:text-[12px] font-black uppercase tracking-[0.3em] text-brand-text-muted block ml-1">
      {children}
    </label>
    {extra && (
      <span className="text-[10px] font-bold text-brand-text-muted uppercase tracking-widest mr-2">
        {extra}
      </span>
    )}
  </div>
)

export const FormSection = ({
  children,
  className = '',
}: {
  children: React.ReactNode
  className?: string
}) => <div className={`min-w-0 ${className}`}>{children}</div>
