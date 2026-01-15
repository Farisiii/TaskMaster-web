'use client'

import { useRef } from 'react'
import { Camera, LogOut, Plus } from 'lucide-react'

interface ProfileSidebarProps {
  userData: { name: string; email: string }
  onEdit: (type: 'name' | 'email') => void
  onImageUpload?: (file: File) => void
}

export const ProfileSidebar = ({
  userData,
  onEdit,
  onImageUpload,
}: ProfileSidebarProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleImageClick = () => {
    fileInputRef.current?.click()
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file && onImageUpload) onImageUpload(file)
  }

  return (
    <aside className="lg:col-span-4 xl:col-span-4 lg:sticky lg:top-[120px]">
      <div className="bg-white rounded-[32px] sm:rounded-[40px] lg:rounded-[48px] p-6 sm:p-8 border border-brand-border shadow-xl shadow-brand-teal/5 flex flex-col items-center text-center w-full">
        <input
          type="file"
          ref={fileInputRef}
          className="hidden"
          accept="image/*"
          onChange={handleFileChange}
        />

        {/* FOTO PROFIL AREA */}
        <div
          className="relative mb-6 shrink-0 group cursor-pointer touch-manipulation"
          onClick={handleImageClick}
        >
          <div className="w-28 h-28 sm:w-32 sm:h-32 xl:w-44 xl:h-44 rounded-[32px] sm:rounded-[40px] lg:rounded-[56px] overflow-hidden border-[4px] sm:border-[6px] border-brand-background shadow-inner relative ring-1 ring-brand-teal/10 bg-brand-teal/5">
            <img
              src={`/images/people-icon.webp`}
              alt="Profile"
              className="w-full h-full object-cover transition-transform duration-500 lg:group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-brand-teal/60 opacity-0 lg:group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white backdrop-blur-sm">
              <Camera size={24} />
            </div>
          </div>
          <div className="absolute -bottom-1 -right-1 w-9 h-9 sm:w-10 sm:h-10 lg:w-12 lg:h-12 bg-brand-lime text-brand-teal rounded-xl sm:rounded-2xl lg:rounded-3xl border-[3px] sm:border-[4px] border-white flex items-center justify-center shadow-lg">
            <Plus size={18} strokeWidth={3} />
          </div>
        </div>

        {/* INFO SECTION: Sekarang Interaktif */}
        <div className="w-full min-w-0 mb-8 space-y-1">
          <h2 className="text-lg sm:text-xl lg:text-2xl xl:text-3xl font-black italic mb-1 truncate px-2 text-brand-text-primary group-hover/text:text-brand-teal transition-colors">
            {userData.name}
          </h2>

          <p className="text-[10px] sm:text-xs lg:text-sm font-bold text-brand-text-muted truncate px-2 uppercase tracking-wider group-hover/text:text-brand-teal/70 transition-colors">
            {userData.email}
          </p>
        </div>

        {/* SIGN OUT: Dibuat Lebih Kontras (Solid Style) */}
        <button className="w-full sm:w-2/3 lg:w-full py-4 bg-brand-state-danger text-white rounded-[18px] sm:rounded-[20px] font-black uppercase text-[10px] lg:text-xs tracking-[0.2em] shadow-lg shadow-brand-state-danger/20 active:scale-[0.96] lg:hover:brightness-110 transition-all duration-200 flex items-center justify-center gap-2">
          <LogOut size={16} /> Sign Out Account
        </button>
      </div>
    </aside>
  )
}
