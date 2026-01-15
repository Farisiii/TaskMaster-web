import { useMemo } from 'react'

export function useTaskFilters(
  tasks: any[],
  category: string,
  selectedTags: string[],
  search: string
) {
  return useMemo(() => {
    return tasks
      .filter((task) => {
        const matchesSearch = task.title
          .toLowerCase()
          .includes(search.toLowerCase())
        if (!matchesSearch) return false

        let matchesCategory = true
        if (category === 'URGENT')
          matchesCategory = task.isUrgent && !task.isCompleted
        else if (category === 'TODAY')
          matchesCategory = task.deadline.toLowerCase() === 'today'
        else if (category !== 'ALL')
          matchesCategory = task.category === category

        const matchesTag =
          selectedTags.length === 0 ||
          selectedTags.some((tag) => task.tags.includes(tag))

        return matchesCategory && matchesTag
      })
      .sort((a, b) => Number(a.isCompleted) - Number(b.isCompleted))
  }, [tasks, category, selectedTags, search])
}
