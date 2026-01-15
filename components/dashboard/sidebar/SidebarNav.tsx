'use client'
import { Inbox, Calendar, AlertCircle, Folder } from 'lucide-react'

export const SidebarNav = ({
  activeCategory,
  onCategoryChange,
  onClose,
}: any) => {
  const MENU = [
    { id: 'ALL', icon: Inbox, label: 'All Activities' },
    { id: 'TODAY', icon: Calendar, label: 'Today' },
    { id: 'URGENT', icon: AlertCircle, label: 'Urgent' },
  ]

  const PROJECTS = ['WORK', 'DESIGN', 'PERSONAL']

  const NavItem = ({ item, isProject = false }: any) => {
    const id = isProject ? item : item.id
    const isActive = activeCategory === id
    const Icon = isProject ? Folder : item.icon

    return (
      <button
        onClick={() => {
          onCategoryChange(id)
          onClose()
        }}
        className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all active:scale-[0.98] touch-manipulation ${
          isActive
            ? 'bg-white/10 text-brand-lime font-bold shadow-sm ring-1 ring-white/5'
            : 'text-white/50 active:bg-white/5 active:text-white lg:hover:text-white lg:hover:bg-white/5'
        }`}
      >
        <Icon
          size={isProject ? 18 : 20}
          strokeWidth={isActive ? 3 : 2}
          className={`${isActive ? 'text-brand-lime' : ''} ${
            isProject && isActive ? 'fill-brand-lime/20' : ''
          }`}
        />
        <span
          className={`text-sm tracking-wide ${isProject ? 'capitalize' : ''}`}
        >
          {isProject ? item.toLowerCase() : item.label}
        </span>
      </button>
    )
  }

  return (
    <nav className="flex-1 space-y-1 overflow-y-auto custom-scrollbar pr-1 overscroll-contain">
      <p className="px-4 text-[9px] sm:text-[10px] font-black uppercase tracking-[0.2em] text-brand-lime/40 mb-3 mt-2">
        Details
      </p>
      <div className="space-y-1">
        {MENU.map((item) => (
          <NavItem key={item.id} item={item} />
        ))}
      </div>

      <div className="pt-8 pb-4">
        <p className="px-4 text-[9px] sm:text-[10px] font-black uppercase tracking-[0.2em] text-brand-lime/40 mb-3">
          Projects
        </p>
        <div className="space-y-1">
          {PROJECTS.map((project) => (
            <NavItem key={project} item={project} isProject />
          ))}
        </div>
      </div>
    </nav>
  )
}
