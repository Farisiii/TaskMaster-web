'use client'
import { SidebarHeader } from './SidebarHeader'
import { SidebarProfile } from './SidebarProfile'
import { SidebarNav } from './SidebarNav'

interface SidebarProps {
  user: any
  isOpen: boolean
  onClose: () => void
  activeCategory: string
  onCategoryChange: (category: string) => void
  isLoggedIn: boolean
}

export default function Sidebar({
  user,
  isOpen,
  onClose,
  activeCategory,
  onCategoryChange,
  isLoggedIn,
}: SidebarProps) {
  return (
    <>
      {/* Overlay Backdrop */}
      <div
        className={`fixed inset-0 bg-black/60 z-[60] backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />

      {/* Main Sidebar Panel */}
      {/* PERUBAHAN: w-[280px] (mobile) -> sm:w-[320px] (tablet) -> lg:w-[350px] (desktop) */}
      <aside
        className={`fixed inset-y-0 left-0 z-[70] flex flex-col w-[280px] sm:w-[320px] lg:w-[350px] bg-brand-teal h-full p-5 sm:p-7 lg:p-8 text-white border-r border-white/5 transition-transform duration-500 ease-in-out shadow-2xl ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <SidebarHeader onClose={onClose} />

        <SidebarProfile user={user} isLoggedIn={isLoggedIn} onClose={onClose} />

        <SidebarNav
          activeCategory={activeCategory}
          onCategoryChange={onCategoryChange}
          onClose={onClose}
        />
      </aside>
    </>
  )
}
