"use client"

import { useFilters } from "@/hooks/use-filters"
import { useBugs } from "@/hooks/use-bugs"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { X, ArrowUpDown } from "lucide-react"

const statuses = ["open", "in-progress", "resolved", "closed", "reopened"]
const priorities = ["low", "medium", "high", "critical"]
const sortOptions = [
  { value: "date", label: "Date Created" },
  { value: "priority", label: "Priority" },
  { value: "status", label: "Status" },
  { value: "title", label: "Title" },
]

export function BugFilters() {
  const { filters, searchQuery, setStatusFilter, setPriorityFilter, setSearchQuery, clearFilters } = useFilters()
  const { setSorting, currentSort } = useBugs()

  const handleSortChange = (newSortBy: string) => {
    if (newSortBy === currentSort.sortBy) {
      // Toggle sort order if clicking the same sort option
      setSorting(newSortBy as any, currentSort.sortOrder === "asc" ? "desc" : "asc")
    } else {
      // Set new sort with descending order
      setSorting(newSortBy as any, "desc")
    }
  }

  return (
    <Card className="bg-slate-800 border-slate-700">
      <CardHeader>
        <CardTitle className="text-white">Filters & Sorting</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Search */}
        <div>
          <label className="text-sm font-medium text-slate-300 block mb-2">Search</label>
          <Input
            placeholder="Search bugs..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-500"
          />
        </div>

        {/* Status Filter */}
        <div>
          <label className="text-sm font-medium text-slate-300 block mb-2">Status</label>
          <div className="flex flex-wrap gap-2">
            {statuses.map((status) => (
              <button
                key={status}
                onClick={() => {
                  const newStatuses = filters.status.includes(status)
                    ? filters.status.filter((s) => s !== status)
                    : [...filters.status, status]
                  setStatusFilter(newStatuses)
                }}
                className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                  filters.status.includes(status)
                    ? "bg-blue-600 text-white"
                    : "bg-slate-700 text-slate-300 hover:bg-slate-600"
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        {/* Priority Filter */}
        <div>
          <label className="text-sm font-medium text-slate-300 block mb-2">Priority</label>
          <div className="flex flex-wrap gap-2">
            {priorities.map((priority) => (
              <button
                key={priority}
                onClick={() => {
                  const newPriorities = filters.priority.includes(priority)
                    ? filters.priority.filter((p) => p !== priority)
                    : [...filters.priority, priority]
                  setPriorityFilter(newPriorities)
                }}
                className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                  filters.priority.includes(priority)
                    ? "bg-blue-600 text-white"
                    : "bg-slate-700 text-slate-300 hover:bg-slate-600"
                }`}
              >
                {priority}
              </button>
            ))}
          </div>
        </div>

        <div className="border-t border-slate-700 pt-4">
          <label className="text-sm font-medium text-slate-300 block mb-2">Sort By</label>
          <div className="flex flex-wrap gap-2">
            {sortOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => handleSortChange(option.value)}
                className={`px-3 py-1 rounded text-sm font-medium transition-colors flex items-center gap-1 ${
                  currentSort.sortBy === option.value
                    ? "bg-purple-600 text-white"
                    : "bg-slate-700 text-slate-300 hover:bg-slate-600"
                }`}
              >
                {option.label}
                {currentSort.sortBy === option.value && (
                  <ArrowUpDown className={`w-3 h-3 ${currentSort.sortOrder === "asc" ? "rotate-180" : ""}`} />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Clear Filters */}
        {(filters.status.length > 0 || filters.priority.length > 0 || searchQuery) && (
          <Button
            onClick={clearFilters}
            variant="outline"
            className="w-full text-slate-300 bg-transparent hover:bg-slate-700"
          >
            <X className="w-4 h-4 mr-2" />
            Clear Filters
          </Button>
        )}
      </CardContent>
    </Card>
  )
}
