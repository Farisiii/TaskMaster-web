'use client'

import { useState, useEffect } from 'react'
import Modal from '@/components/ui/Modal'
import { X, User, Mail, Save, Sparkles } from 'lucide-react'

interface EditProfileModalProps {
  isOpen: boolean
  onClose: () => void
  type: 'name' | 'email'
  currentValue: string
  onSave: (newValue: string) => void
}

export default function EditProfileModal({
  isOpen,
  onClose,
  type,
  currentValue,
  onSave,
}: EditProfileModalProps) {
  const [value, setValue] = useState('')

  useEffect(() => {
    if (isOpen) setValue(currentValue)
  }, [isOpen, currentValue])

  const isName = type === 'name'

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave(value)
    onClose()
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} maxWidth="max-w-md">
      <div className="flex flex-col font-sans p-1">
        {/* HEADER */}
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-brand-border">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-brand-teal text-brand-lime flex items-center justify-center shadow-lg shrink-0">
              {isName ? <User size={22} /> : <Mail size={22} />}
            </div>
            <div className="min-w-0">
              <h2 className="text-xl md:text-2xl font-black text-brand-text-primary uppercase tracking-tighter italic leading-none truncate pr-2">
                Update{' '}
                <span className="text-brand-teal underline decoration-brand-lime decoration-4 underline-offset-4">
                  {isName ? 'Name' : 'Email'}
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

        {/* INFO BOX */}
        <div className="bg-brand-background border-l-4 border-brand-teal p-4 rounded-r-2xl shadow-inner mb-8">
          <p className="text-[9px] lg:text-[10px] font-black text-brand-teal uppercase tracking-[0.2em] mb-1 flex items-center gap-2">
            <Sparkles size={12} /> Current Identity:
          </p>
          <p className="text-sm lg:text-base font-bold text-brand-text-primary italic truncate">
            {currentValue}
          </p>
        </div>

        {/* FORM */}
        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="space-y-3">
            <label className="text-[10px] font-black uppercase tracking-[0.3em] text-brand-text-muted ml-1">
              New {isName ? 'Profile Name' : 'Gmail Address'}
            </label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none text-brand-text-muted group-focus-within:text-brand-teal transition-colors">
                {isName ? <User size={18} /> : <Mail size={18} />}
              </div>
              <input
                type={isName ? 'text' : 'email'}
                value={value}
                onChange={(e) => setValue(e.target.value)}
                autoFocus
                className="w-full pl-14 pr-6 py-5 bg-brand-background border-2 border-brand-border rounded-[24px] font-black text-brand-text-primary focus:border-brand-teal focus:ring-8 focus:ring-brand-teal/5 outline-none transition-all"
                placeholder={`Enter new ${type}...`}
                required
              />
            </div>
          </div>

          {/* ACTION BUTTONS */}
          <div className="flex flex-col sm:flex-row gap-4 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 order-2 sm:order-1 py-4 rounded-2xl bg-white border-2 border-brand-border text-[10px] lg:text-[11px] font-black uppercase tracking-widest text-brand-text-muted active:bg-brand-background transition-colors outline-none"
            >
              Abort Change
            </button>

            <button
              type="submit"
              className="flex-[1.5] order-1 sm:order-2 py-4 rounded-2xl bg-brand-teal text-[10px] lg:text-[11px] font-black uppercase tracking-widest text-brand-lime shadow-xl shadow-brand-teal/20 active:scale-[0.97] transition-all outline-none lg:hover:brightness-110 flex items-center justify-center gap-2"
            >
              <Save size={18} /> Confirm Update
            </button>
          </div>
        </form>
      </div>
    </Modal>
  )
}
