'use client'
import { useState, useEffect } from 'react'
import Modal from '@/components/ui/Modal'
import { X, Filter, Hash } from 'lucide-react'

export default function TagFilterModal({
  isOpen,
  onClose,
  allTags, // Masukkan allUniqueTags di sini
  selectedTags,
  onApply,
}: any) {
  const [tempTags, setTempTags] = useState<string[]>([])

  useEffect(() => {
    if (isOpen) setTempTags(selectedTags)
  }, [isOpen, selectedTags])

  return (
    <Modal isOpen={isOpen} onClose={onClose} maxWidth="max-w-md">
      <div className="flex flex-col font-sans select-none">
        {/* HEADER */}
        <div className="flex items-center justify-between mb-8 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-2xl bg-brand-teal text-brand-lime flex items-center justify-center shadow-lg shadow-brand-teal/20">
              <Filter size={20} />
            </div>
            <div className="flex flex-col">
              <h3 className="text-xl lg:text-2xl font-black text-brand-text-primary uppercase italic tracking-tighter leading-none">
                Filter <span className="text-brand-teal">Tags</span>
              </h3>
              <span className="text-[9px] font-bold text-brand-text-muted uppercase tracking-[0.2em] mt-1">
                {allTags?.length || 0} Total Tags Detected
              </span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-3 border border-brand-border rounded-xl active:scale-90 transition-all text-brand-state-danger lg:hover:bg-brand-state-danger/5 touch-manipulation outline-none"
          >
            <X size={20} strokeWidth={3} />
          </button>
        </div>

        {/* CONTENT AREA: Dynamic Flex Layout */}
        <div className="py-2">
          {allTags && allTags.length > 0 ? (
            <div className="flex flex-wrap gap-2.5 max-h-[40vh] overflow-y-auto no-scrollbar pr-2">
              {allTags.map((tag: string) => {
                const isSelected = tempTags.includes(tag)
                return (
                  <button
                    key={tag}
                    onClick={() =>
                      setTempTags((prev) =>
                        isSelected
                          ? prev.filter((t) => t !== tag)
                          : [...prev, tag]
                      )
                    }
                    className={`px-4 py-3 rounded-2xl border-2 flex items-center gap-2 font-black uppercase text-[10px] tracking-widest transition-all duration-200 active:scale-[0.96] touch-manipulation outline-none ${
                      isSelected
                        ? 'bg-brand-teal border-brand-teal text-brand-lime shadow-md shadow-brand-teal/10'
                        : 'bg-white border-brand-border text-brand-text-secondary lg:hover:border-brand-teal/30'
                    }`}
                  >
                    <Hash
                      size={10}
                      strokeWidth={4}
                      className={
                        isSelected ? 'text-brand-lime' : 'text-brand-teal/30'
                      }
                    />
                    <span className="truncate max-w-[200px]">{tag}</span>
                  </button>
                )
              })}
            </div>
          ) : (
            <div className="py-10 text-center opacity-40 italic text-xs font-bold uppercase tracking-widest text-brand-text-muted">
              No tags found in database
            </div>
          )}
        </div>

        {/* FOOTER ACTIONS */}
        <div className="mt-10 space-y-4 shrink-0">
          <button
            onClick={() => {
              onApply(tempTags)
              onClose()
            }}
            className="w-full bg-brand-teal text-brand-lime py-5 rounded-[24px] font-black uppercase tracking-[0.2em] text-[11px] shadow-xl shadow-brand-teal/20 active:scale-[0.97] transition-all touch-manipulation lg:hover:brightness-110"
          >
            Apply Selection ({tempTags.length})
          </button>

          <button
            onClick={() => setTempTags([])}
            className={`w-full py-4 rounded-2xl bg-white border-2 border-brand-border text-[10px] lg:text-[11px] font-black uppercase tracking-widest active:bg-brand-background transition-colors touch-manipulation outline-none ${
              tempTags.length > 0
                ? 'text-brand-state-danger'
                : 'text-brand-text-muted'
            }`}
          >
            Clear All Tags
          </button>
        </div>
      </div>
    </Modal>
  )
}
