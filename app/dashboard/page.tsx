'use client'

import { Plus, Lock } from 'lucide-react'
import Sidebar from '@/components/dashboard/sidebar/Sidebar'
import TaskCard from '@/components/dashboard/taskcard/TaskCard'
import DashboardHeader from '@/components/dashboard/DashboardHeader'
import EmptyTaskState from '@/components/dashboard/EmptyTaskState'
import { DUMMY_DATA } from '@/constants/dummyData'
import { useDashboard } from '@/hooks/useDashboard'
import { DashboardModals } from '@/components/dashboard/modal/DashboardModals'

export default function DashboardPage() {
  const { state, actions } = useDashboard()

  return (
    <div className="flex h-screen bg-brand-background overflow-hidden relative font-sans">
      <Sidebar
        user={DUMMY_DATA.user}
        isLoggedIn={state.isLoggedIn}
        isOpen={state.isSidebarOpen}
        onClose={() => actions.setIsSidebarOpen(false)}
        activeCategory={state.activeCategory}
        onCategoryChange={(cat) => {
          if (!state.isLoggedIn && cat !== 'ALL')
            return actions.setIsAuthModalOpen(true)
          actions.setActiveCategory(cat)
          actions.setSelectedTags([])
        }}
      />

      <main className="flex-1 flex flex-col h-full min-w-0 overflow-hidden relative">
        <DashboardHeader
          isLoggedIn={state.isLoggedIn}
          activeCategory={state.activeCategory}
          searchQuery={state.searchQuery}
          setSearchQuery={actions.setSearchQuery}
          setIsSidebarOpen={actions.setIsSidebarOpen}
          handleCreateTask={actions.handleCreateAction}
          allTags={state.dynamicTags}
          selectedTags={state.selectedTags}
          onTagApply={actions.setSelectedTags}
          isFilterOpen={state.isFilterOpen}
          setIsFilterOpen={actions.setIsFilterOpen}
        />

        <div className="flex-1 overflow-y-auto p-4 lg:p-6 xl:p-10 no-scrollbar">
          <div className="grid grid-cols-1 lg:grid-cols-2 3xl:grid-cols-3 gap-5 lg:gap-8 pb-24 lg:pb-10 items-stretch">
            {state.filteredTasks.length > 0 ? (
              state.filteredTasks.map((task) => (
                <div
                  key={task.id}
                  className={`h-full transition-opacity duration-300 ${
                    !state.isLoggedIn ? 'opacity-70' : ''
                  }`}
                >
                  <TaskCard
                    {...task}
                    date={task.deadline}
                    onToggle={() =>
                      actions.handleProtectedAction(() =>
                        console.log('Toggled')
                      )
                    }
                    onEdit={() => actions.handleEditAction(task.id)}
                    onDelete={() =>
                      actions.handleProtectedAction(() =>
                        actions.setDeleteModal({
                          isOpen: true,
                          taskId: task.id,
                          taskTitle: task.title,
                        })
                      )
                    }
                  />
                </div>
              ))
            ) : (
              <div className="col-span-full py-20">
                <EmptyTaskState />
              </div>
            )}
          </div>
        </div>

        {/* FAB MOBILE */}
        {!state.isFilterOpen &&
          !state.isCreateModalOpen &&
          !state.isAuthModalOpen && (
            <button
              onClick={actions.handleCreateAction}
              className="md:hidden fixed bottom-8 right-6 bg-brand-lime text-brand-teal p-5 rounded-[24px] shadow-2xl z-40 border-4 border-brand-background active:scale-110 transition-all flex items-center justify-center animate-in fade-in zoom-in duration-300"
            >
              {state.isLoggedIn ? (
                <Plus strokeWidth={4} className="w-6 h-6" />
              ) : (
                <Lock strokeWidth={3} className="w-6 h-6" />
              )}
            </button>
          )}
      </main>

      <DashboardModals state={state} actions={actions} />
    </div>
  )
}
