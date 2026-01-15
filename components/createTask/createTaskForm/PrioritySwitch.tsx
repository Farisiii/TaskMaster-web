'use client'
import { FormLabel } from './FormSection'

export const PrioritySwitch = () => (
  <div className="w-full md:w-80 shrink-0">
    <FormLabel>Priority Level</FormLabel>
    <div className="flex items-center justify-between p-4 md:p-5 bg-brand-teal rounded-[24px] border-2 border-brand-teal shadow-xl shadow-brand-teal/20">
      <span className="text-xs font-black text-brand-lime uppercase tracking-widest truncate mr-2">
        Urgent Task
      </span>
      <label className="relative inline-flex items-center cursor-pointer shrink-0">
        <input type="checkbox" className="sr-only peer" />
        <div className="w-12 h-6 bg-brand-teal-600/50 rounded-full peer peer-checked:bg-brand-state-danger after:content-[''] after:absolute after:top-[4px] after:left-[4px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-6"></div>
      </label>
    </div>
  </div>
)
