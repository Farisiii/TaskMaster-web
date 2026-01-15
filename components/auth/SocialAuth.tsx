'use client'
import Image from 'next/image'

export default function SocialAuth({ label }: { label: string }) {
  return (
    <div className="space-y-4 lg:space-y-5">
      {/* Divider Section */}
      <div className="relative py-2">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-brand-border/60" />
        </div>
        <span className="relative bg-white px-4 lg:px-6 text-[9px] lg:text-[10px] font-black uppercase tracking-[0.25em] lg:tracking-[0.3em] text-brand-text-muted block w-fit mx-auto">
          {label}
        </span>
      </div>

      {/* Google Button: Optimized for Touch & Desktop */}
      <button
        type="button"
        /* 1. lg:hover: Mengunci efek hover hanya di desktop.
          2. active:scale-[0.97]: Feedback visual instan saat ditekan di HP.
          3. transition-all duration-200: Animasi transisi yang lebih halus.
          4. touch-manipulation: Menghilangkan delay klik di browser mobile.
        */
        className="w-full flex items-center justify-center gap-3 lg:gap-4 px-6 py-4 bg-white border-2 border-brand-border rounded-[18px] lg:rounded-[20px] transition-all duration-200 font-black uppercase tracking-widest text-brand-text-primary shadow-sm lg:hover:bg-brand-background lg:hover:border-brand-teal/20 lg:hover:shadow-md active:scale-[0.97] active:bg-brand-background/50 text-[10px] lg:text-xs outline-none touch-manipulation select-none"
      >
        <div className="shrink-0 w-5 h-5 flex items-center justify-center">
          <Image
            src="/images/google-icon.svg"
            width={20}
            height={20}
            alt="Google"
            className="w-full h-full object-contain"
          />
        </div>
        <span>Google Account</span>
      </button>
    </div>
  )
}
