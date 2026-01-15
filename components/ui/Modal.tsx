'use client'

interface ModalProps {
  isOpen: boolean
  onClose: () => void
  children: React.ReactNode
  maxWidth?: string // Tambahkan ini: md, lg, xl, 4xl, 5xl, dll.
}

export default function Modal({
  isOpen,
  onClose,
  children,
  maxWidth = 'max-w-4xl',
}: ModalProps) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 lg:p-8">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-brand-teal/60 backdrop-blur-xl transition-opacity duration-500 animate-in fade-in"
        onClick={onClose}
      />

      <div
        className={`relative w-full ${maxWidth} bg-white shadow-[0_32px_64px_-16px_rgba(29,77,79,0.3)] rounded-[48px] transition-all animate-in fade-in zoom-in slide-in-from-bottom-8 duration-500 overflow-visible`}
      >
        <div className="p-6 lg:p-10 max-h-[90vh] overflow-y-auto no-scrollbar">
          {children}
        </div>
      </div>
    </div>
  )
}
