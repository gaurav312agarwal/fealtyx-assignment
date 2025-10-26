"use client"

import { useAppContext } from "@/lib/context"

export function useFilters() {
  const { state, dispatch } = useAppContext()

  const setStatusFilter = (statuses: string[]) => {
    dispatch({
      type: "SET_FILTERS",
      payload: { ...state.filters, status: statuses },
    })
  }

  const setPriorityFilter = (priorities: string[]) => {
    dispatch({
      type: "SET_FILTERS",
      payload: { ...state.filters, priority: priorities },
    })
  }

  const setAssigneeFilter = (assignees: string[]) => {
    dispatch({
      type: "SET_FILTERS",
      payload: { ...state.filters, assignedTo: assignees },
    })
  }

  const setSearchQuery = (query: string) => {
    dispatch({ type: "SET_SEARCH_QUERY", payload: query })
  }

  const clearFilters = () => {
    dispatch({
      type: "SET_FILTERS",
      payload: { status: [], priority: [], assignedTo: [] },
    })
    dispatch({ type: "SET_SEARCH_QUERY", payload: "" })
  }

  return {
    filters: state.filters,
    searchQuery: state.searchQuery,
    setStatusFilter,
    setPriorityFilter,
    setAssigneeFilter,
    setSearchQuery,
    clearFilters,
  }
}
