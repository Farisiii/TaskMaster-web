'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { DUMMY_DATA } from '@/constants/dummyData'
import { useTaskFilters } from '@/hooks/useTaskFilters'

export function useDashboard() {
  const router = useRouter()
  const [isLoggedIn] = useState(true)
  const [tasks] = useState(DUMMY_DATA.tasks)
  const [activeCategory, setActiveCategory] = useState('ALL')
  const [selectedTags, setSelectedTags] = useState<string[]>([])
  const [searchQuery, setSearchQuery] = useState('')

  // UI States
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [isFilterOpen, setIsFilterOpen] = useState(false)
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [isEditingTask, setIsEditingTask] = useState(false)
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false)
  const [deleteModal, setDeleteModal] = useState({
    isOpen: false,
    taskId: '',
    taskTitle: '',
  })

  const filteredTasks = useTaskFilters(
    tasks,
    activeCategory,
    selectedTags,
    searchQuery
  )
  const dynamicTags = Array.from(new Set(tasks.flatMap((t) => t.tags)))

  const handleCreateAction = () => {
    if (!isLoggedIn) return setIsAuthModalOpen(true)
    setIsEditingTask(false)
    // Pastikan path sesuai dengan nama folder app/dashboard/createTaskMobile
    window.innerWidth <= 768
      ? router.push('/dashboard/createTaskMobile')
      : setIsCreateModalOpen(true)
  }

  const handleEditAction = (taskId: string) => {
    if (!isLoggedIn) return setIsAuthModalOpen(true)
    setIsEditingTask(true)
    window.innerWidth <= 768
      ? router.push(`/dashboard/createTaskMobile?edit=true&id=${taskId}`)
      : setIsCreateModalOpen(true)
  }

  const handleProtectedAction = (action: () => void) => {
    !isLoggedIn ? setIsAuthModalOpen(true) : action()
  }

  return {
    state: {
      isLoggedIn,
      activeCategory,
      searchQuery,
      isSidebarOpen,
      isFilterOpen,
      isCreateModalOpen,
      isEditingTask,
      isAuthModalOpen,
      deleteModal,
      filteredTasks,
      dynamicTags,
      selectedTags,
    },
    actions: {
      setIsSidebarOpen,
      setSearchQuery,
      setActiveCategory,
      setSelectedTags,
      setIsFilterOpen,
      setIsAuthModalOpen,
      setDeleteModal,
      setIsCreateModalOpen,
      handleCreateAction,
      handleEditAction,
      handleProtectedAction,
    },
  }
}
