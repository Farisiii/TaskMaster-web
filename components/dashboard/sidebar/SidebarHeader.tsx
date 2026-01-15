'use client'
import Image from 'next/image'
import { X } from 'lucide-react'

export const SidebarHeader = ({ onClose }: { onClose: () => void }) => (
  <div className="flex items-center justify-between mb-8 shrink-0">
    <div className="flex items-center gap-3">
      <div className="relative w-9 h-9 sm:w-10 sm:h-10 overflow-hidden rounded-xl shadow-lg border border-white/10 shrink-0">
        <Image
          src="/images/logo.webp"
          alt="Logo"
          fill
          className="object-cover"
          priority
        />
      </div>
      <span className="text-xl sm:text-2xl font-black uppercase text-brand-lime italic tracking-tight truncate pr-2">
        TaskMaster
      </span>
    </div>
    <button
      onClick={onClose}
      className="ml-2 text-brand-lime active:scale-90 transition-all touch-manipulation outline-none"
    >
      <X size={22} strokeWidth={3} />
    </button>
  </div>
)
