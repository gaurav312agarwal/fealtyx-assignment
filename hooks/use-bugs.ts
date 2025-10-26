"use client"

import { useAppContext } from "@/lib/context"
import type { Bug } from "@/lib/types"

export function useBugs() {
  const { state, dispatch } = useAppContext()

  const filteredBugs = state.bugs.filter((bug) => {
    const matchesSearch =
      bug.title.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
      bug.description.toLowerCase().includes(state.searchQuery.toLowerCase())

    const matchesStatus = state.filters.status.length === 0 || state.filters.status.includes(bug.status)
    const matchesPriority = state.filters.priority.length === 0 || state.filters.priority.includes(bug.priority)
    const matchesAssignee =
      state.filters.assignedTo.length === 0 || state.filters.assignedTo.includes(bug.assignedTo || "")

    return matchesSearch && matchesStatus && matchesPriority && matchesAssignee
  })

  const sortedBugs = [...filteredBugs].sort((a, b) => {
    let compareValue = 0

    switch (state.sortBy) {
      case "date":
        compareValue = new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        break
      case "priority":
        const priorityOrder = { critical: 4, high: 3, medium: 2, low: 1 }
        compareValue =
          priorityOrder[b.priority as keyof typeof priorityOrder] -
          priorityOrder[a.priority as keyof typeof priorityOrder]
        break
      case "status":
        compareValue = a.status.localeCompare(b.status)
        break
      case "title":
        compareValue = a.title.localeCompare(b.title)
        break
    }

    return state.sortOrder === "asc" ? -compareValue : compareValue
  })

  const addBug = (bug: Omit<Bug, "id" | "createdAt" | "updatedAt">) => {
    const newBug: Bug = {
      ...bug,
      id: `bug-${Date.now()}`,
      createdAt: new Date(),
      updatedAt: new Date(),
    }
    dispatch({ type: "ADD_BUG", payload: newBug })
  }

  const updateBug = (id: string, updates: Partial<Bug>) => {
    const bug = state.bugs.find((b) => b.id === id)
    if (bug) {
      dispatch({
        type: "UPDATE_BUG",
        payload: { ...bug, ...updates, updatedAt: new Date() },
      })
    }
  }

  const deleteBug = (id: string) => {
    dispatch({ type: "DELETE_BUG", payload: id })
  }

  const getBugById = (id: string) => state.bugs.find((b) => b.id === id)

  const setSorting = (sortBy: "date" | "priority" | "status" | "title", sortOrder: "asc" | "desc") => {
    dispatch({ type: "SET_SORT", payload: { sortBy, sortOrder } })
  }

  return {
    bugs: state.bugs,
    filteredBugs: sortedBugs,
    addBug,
    updateBug,
    deleteBug,
    getBugById,
    setSorting,
    currentSort: { sortBy: state.sortBy, sortOrder: state.sortOrder },
  }
}
