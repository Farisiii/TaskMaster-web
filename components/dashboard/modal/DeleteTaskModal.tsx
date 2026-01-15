'use client'
import { Trash2, X } from 'lucide-react'
import Modal from '@/components/ui/Modal'

export default function DeleteTaskModal({
  isOpen,
  onClose,
  onConfirm,
  taskTitle,
}: any) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} maxWidth="max-w-md">
      <div className="flex flex-col font-sans p-2 sm:p-0">
        {/* HEADER */}
        <div className="flex items-center justify-between mb-6 sm:mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-brand-state-danger text-white flex items-center justify-center shadow-lg shadow-brand-state-danger/20">
              <Trash2 size={20} />
            </div>
            <h3 className="text-lg font-black text-brand-text-primary uppercase italic tracking-tighter">
              Final Check?
            </h3>
          </div>
          {/* Close Button - Optimized Touch Area */}
          <button
            onClick={onClose}
            className="p-3 lg:p-2 lg:hover:bg-brand-background rounded-xl border border-brand-border transition-all active:scale-90 touch-manipulation outline-none"
          >
            <X size={18} strokeWidth={3} className="text-brand-state-danger" />
          </button>
        </div>

        {/* TARGET BOX */}
        <div className="bg-brand-background border-l-4 border-brand-state-danger p-4 rounded-r-2xl shadow-inner mb-6">
          <p className="text-[9px] lg:text-[10px] font-black text-brand-state-danger uppercase tracking-widest mb-1">
            Targeting:
          </p>
          <p className="text-sm lg:text-base font-bold text-brand-text-primary italic truncate">
            "{taskTitle}"
          </p>
        </div>

        <p className="text-xs lg:text-sm font-bold text-brand-text-secondary mb-8 px-1 leading-relaxed opacity-90">
          Permanent removal protocol.{' '}
          <span className="text-brand-state-danger font-black">
            No recovery possible.
          </span>
        </p>

        {/* ACTION BUTTONS: Flex-col on mobile, Flex-row on desktop */}
        <div className="flex flex-col sm:flex-row gap-3">
          {/* Abort Button */}
          <button
            onClick={onClose}
            className="flex-1 order-2 sm:order-1 py-4 rounded-2xl bg-white border-2 border-brand-border text-[10px] lg:text-[11px] font-black uppercase tracking-widest text-brand-text-muted active:bg-brand-background transition-colors touch-manipulation outline-none"
          >
            Abort
          </button>

          {/* Confirm Button: Lebih lebar sedikit untuk fokus visual */}
          <button
            onClick={onConfirm}
            className="flex-[1.5] order-1 sm:order-2 py-4 rounded-2xl bg-brand-state-danger text-[10px] lg:text-[11px] font-black uppercase tracking-widest text-white shadow-xl shadow-brand-state-danger/20 active:scale-[0.97] transition-all touch-manipulation outline-none lg:hover:brightness-110"
          >
            Confirm Wipe
          </button>
        </div>
      </div>
    </Modal>
  )
}
