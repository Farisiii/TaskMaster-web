'use client'
import { X, Lock, ShieldAlert } from 'lucide-react'
import { useRouter } from 'next/navigation'
import Modal from '@/components/ui/Modal'

export default function AuthRequiredModal({ isOpen, onClose }: any) {
  const router = useRouter()

  return (
    <Modal isOpen={isOpen} onClose={onClose} maxWidth="max-w-sm">
      <div className="flex flex-col font-sans p-1 sm:p-0 select-none">
        {/* HEADER SECTION */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-brand-teal text-brand-lime flex items-center justify-center shadow-lg shadow-brand-teal/20">
              <Lock size={20} />
            </div>
            <h2 className="text-lg font-black text-brand-text-primary uppercase italic tracking-tighter leading-none">
              Private <span className="text-brand-teal">Zone</span>
            </h2>
          </div>

          {/* Close Button: Optimized for touch */}
          <button
            onClick={onClose}
            className="p-3 -mr-2 lg:p-2 border border-brand-border rounded-xl active:scale-90 transition-all text-brand-state-danger lg:hover:bg-brand-state-danger/5 touch-manipulation outline-none"
            aria-label="Close"
          >
            <X size={18} strokeWidth={3} />
          </button>
        </div>

        {/* INFO ALERT BOX */}
        <div className="mb-8 p-4 bg-brand-background border-l-4 border-brand-lime rounded-r-2xl shadow-inner flex items-start gap-3">
          <ShieldAlert size={18} className="text-brand-teal shrink-0 mt-0.5" />
          <p className="text-[11px] sm:text-xs md:text-sm font-bold text-brand-text-secondary leading-relaxed">
            Authentication is required to orchestrate your tasks. Join the
            workspace to continue.
          </p>
        </div>

        {/* NAVIGATION ACTIONS */}
        <div className="flex flex-col gap-3">
          {/* Sign In: Primary Action */}
          <button
            onClick={() => router.push('/login')}
            className="w-full bg-brand-teal text-brand-lime py-4 rounded-2xl font-black uppercase tracking-widest text-[10px] sm:text-[11px] shadow-xl shadow-brand-teal/20 active:scale-[0.97] transition-all touch-manipulation lg:hover:brightness-110"
          >
            Sign Into TaskMaster
          </button>

          {/* Create Account: Secondary Action */}
          <button
            onClick={() => router.push('/signup')}
            className="w-full bg-white text-brand-text-primary border-2 border-brand-border py-4 rounded-2xl font-black uppercase tracking-widest text-[10px] sm:text-[11px] active:bg-brand-background active:scale-[0.97] transition-all touch-manipulation lg:hover:border-brand-teal/30"
          >
            Create Account
          </button>
        </div>

        {/* Optional: Dismiss Link for mobile comfort */}
        <button
          onClick={onClose}
          className="mt-6 text-[9px] font-black uppercase tracking-[0.2em] text-center text-brand-state-danger transition-colors"
        >
          Maybe Later
        </button>
      </div>
    </Modal>
  )
}
