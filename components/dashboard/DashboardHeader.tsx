'use client'
import { Search, Plus, Menu, Filter } from 'lucide-react'
import TagFilterModal from './modal/TagFilterModal'

export default function DashboardHeader({
  activeCategory,
  searchQuery,
  setSearchQuery,
  setIsSidebarOpen,
  handleCreateTask,
  allTags,
  selectedTags,
  onTagApply,
  isFilterOpen,
  setIsFilterOpen,
}: any) {
  return (
    <header className="bg-brand-teal p-4 sm:p-5 lg:p-8 space-y-5 lg:space-y-6 shrink-0 shadow-xl z-20 text-white select-none">
      {/* TOP SECTION */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 lg:gap-4 min-w-0">
          {/* Menu Trigger: Optimized Touch Target */}
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="p-2 -ml-2 lg:hover:bg-white/10 rounded-xl transition-all text-brand-lime active:scale-90 touch-manipulation outline-none"
          >
            <Menu size={24} className="lg:w-7 lg:h-7" strokeWidth={2.5} />
          </button>

          <h1 className="text-lg lg:text-3xl font-black italic tracking-tighter text-brand-lime uppercase truncate leading-none pr-2">
            {activeCategory === 'ALL' ? 'My Dashboard' : activeCategory}
          </h1>
        </div>

        {/* Action Button: Visible only on Desktop as per your preference */}
        <button
          onClick={handleCreateTask}
          className="hidden md:flex items-center gap-3 bg-brand-lime lg:hover:bg-white text-brand-teal px-6 py-3.5 rounded-2xl font-black text-sm uppercase transition-all shadow-md active:scale-95 touch-manipulation"
        >
          <Plus size={20} strokeWidth={4} />
          <span>Create Task</span>
        </button>
      </div>

      {/* BOTTOM SECTION: Search & Filter */}
      <div className="flex items-center gap-2 lg:gap-3">
        <div className="relative flex-1 group">
          <Search
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40 group-focus-within:text-brand-lime transition-colors pointer-events-none"
            size={18}
          />
          <input
            type="text"
            placeholder="Search tasks..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            /* Menggunakan text-base (16px) untuk mencegah auto-zoom di iOS */
            className="w-full bg-white/10 border border-white/5 rounded-xl lg:rounded-2xl py-3.5 lg:py-4 pl-11 pr-4 text-white placeholder:text-white/30 outline-none focus:bg-white/20 transition-all text-base lg:text-sm font-medium appearance-none"
          />
        </div>

        {/* Filter Trigger: Dynamic State Colors */}
        <button
          onClick={() => setIsFilterOpen(true)}
          className={`relative p-3.5 lg:p-4 rounded-xl lg:rounded-2xl border transition-all flex items-center gap-2 shrink-0 active:scale-90 touch-manipulation outline-none ${
            selectedTags.length > 0
              ? 'bg-brand-lime border-brand-lime text-brand-teal shadow-lg shadow-brand-lime/20'
              : 'bg-white/10 border-white/5 text-white lg:hover:bg-white/20'
          }`}
        >
          <Filter size={18} className="lg:w-5 lg:h-5" />

          {/* Label Tag hanya muncul di Desktop untuk menjaga kebersihan Mobile */}
          {selectedTags.length > 0 && (
            <div className="hidden lg:flex items-center gap-2 ml-1">
              <div className="w-px h-3 bg-brand-teal/20" />
              <span className="text-[10px] font-black uppercase tracking-widest">
                {selectedTags.length} Tags
              </span>
            </div>
          )}

          {/* Mobile Badge: Simpel dan tidak merusak layout tombol */}
          {selectedTags.length > 0 && (
            <span className="lg:hidden absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-white text-[8px] font-black text-brand-teal ring-2 ring-brand-teal">
              {selectedTags.length}
            </span>
          )}
        </button>
      </div>

      <TagFilterModal
        isOpen={isFilterOpen}
        onClose={() => setIsFilterOpen(false)}
        allTags={allTags}
        selectedTags={selectedTags}
        onApply={onTagApply}
      />
    </header>
  )
}
