'use client'
import Modal from '@/components/ui/Modal'
import CreateTaskForm from './createTaskForm/CreateTaskForm'
import { X, PlusCircle, Edit3 } from 'lucide-react'

interface CreateTaskModalProps {
  isOpen: boolean
  onClose: () => void
  isEdit?: boolean
}

export default function CreateTaskModal({
  isOpen,
  onClose,
  isEdit = false,
}: CreateTaskModalProps) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} maxWidth="max-w-5xl">
      <div className="flex flex-col h-[85vh] md:h-[80vh] font-sans pt-2">
        {/* HEADER: Tombol X di dalam grid header */}
        <div className="sticky top-0 z-10 bg-white flex items-center justify-between pb-6 border-b border-brand-border shrink-0 px-1">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 md:w-14 md:h-14 rounded-2xl bg-brand-teal text-brand-lime flex items-center justify-center shadow-lg shrink-0">
              {isEdit ? <Edit3 size={22} /> : <PlusCircle size={22} />}
            </div>
            <div className="min-w-0">
              <h2 className="text-xl md:text-2xl font-black text-brand-text-primary uppercase tracking-tighter italic leading-none truncate">
                {isEdit ? 'Update' : 'New'}{' '}
                <span className="text-brand-teal underline decoration-brand-lime decoration-4 underline-offset-4">
                  Task
                </span>
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-3 hover:bg-brand-teal/5 rounded-2xl border border-brand-border shadow-sm transition-all active:scale-90"
          >
            <X size={20} strokeWidth={3} className="text-brand-state-danger" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto no-scrollbar px-1 py-6">
          <CreateTaskForm isMobile={false} isEdit={isEdit} />
        </div>
      </div>
    </Modal>
  )
}
