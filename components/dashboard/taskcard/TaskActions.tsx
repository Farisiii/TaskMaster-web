'use client'
import { Pencil, Trash2 } from 'lucide-react'

export const TaskActions = ({ isCompleted, onEdit, onDelete }: any) => (
  <div className="flex flex-row items-center gap-2 w-full sm:w-auto pt-4 sm:pt-0 sm:pl-6 mt-2 sm:mt-0 border-t border-gray-50 sm:border-none shrink-0">
    <button
      onClick={onEdit}
      disabled={isCompleted}
      className={`flex-1 sm:flex-none sm:w-11 sm:h-11 h-12 rounded-2xl flex items-center justify-center gap-2 transition-all active:scale-95 ${
        isCompleted
          ? 'bg-gray-100 text-gray-400 opacity-50'
          : 'bg-brand-teal/[0.05] text-brand-teal lg:hover:bg-brand-teal lg:hover:text-white shadow-sm'
      }`}
    >
      <Pencil size={18} />
      <span className="sm:hidden text-[10px] font-black uppercase">Edit</span>
    </button>
    <button
      onClick={onDelete}
      className={`flex-1 sm:flex-none sm:w-11 sm:h-11 h-12 rounded-2xl flex items-center justify-center gap-2 transition-all active:scale-95 ${
        isCompleted
          ? 'bg-gray-100 text-gray-400 opacity-50'
          : 'bg-brand-state-danger/[0.05] text-brand-state-danger lg:hover:bg-brand-state-danger lg:hover:text-white shadow-sm'
      }`}
    >
      <Trash2 size={18} />
      <span className="sm:hidden text-[10px] font-black uppercase">Delete</span>
    </button>
  </div>
)
