'use client'
import { LogIn, ChevronRight } from 'lucide-react'
import { useRouter } from 'next/navigation'

export const SidebarProfile = ({ user, isLoggedIn, onClose }: any) => {
  const router = useRouter()

  if (!isLoggedIn) {
    return (
      <div className="mb-8 shrink-0">
        <button
          onClick={() => router.push('/login')}
          className="w-full bg-brand-lime text-brand-teal p-4 rounded-[22px] font-black uppercase text-[10px] sm:text-xs tracking-widest flex items-center justify-center gap-3 transition-all shadow-lg active:scale-[0.97] touch-manipulation"
        >
          <LogIn size={18} /> Sign In Now
        </button>
      </div>
    )
  }

  return (
    <div className="mb-8 shrink-0">
      <button
        onClick={() => {
          router.push('/account')
          onClose()
        }}
        className="group w-full bg-black/20 px-4 py-3.5 rounded-[22px] border border-white/5 flex items-center gap-3 transition-all text-left active:bg-black/40 touch-manipulation outline-none"
      >
        <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-brand-lime flex items-center justify-center text-brand-teal font-black text-sm uppercase shadow-inner shrink-0">
          {user.avatar}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-black truncate text-brand-lime leading-tight">
            {user.name}
          </p>
          <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest truncate">
            {user.email}
          </p>
        </div>
        <ChevronRight
          size={16}
          className="text-brand-lime opacity-40 group-active:translate-x-1 transition-all"
        />
      </button>
    </div>
  )
}
