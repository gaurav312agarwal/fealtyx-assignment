"use client"

import { useBugs } from "@/hooks/use-bugs"
import { useAppContext } from "@/lib/context"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { AlertCircle, CheckCircle, Clock } from "lucide-react"

interface BugListProps {
  onSelectBug: (bugId: string) => void
  selectedBugId?: string
}

export function BugList({ onSelectBug, selectedBugId }: BugListProps) {
  const { filteredBugs } = useBugs()
  const { state } = useAppContext()

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "open":
        return <AlertCircle className="w-4 h-4 text-red-400" />
      case "in-progress":
        return <Clock className="w-4 h-4 text-blue-400" />
      case "resolved":
        return <CheckCircle className="w-4 h-4 text-green-400" />
      default:
        return null
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "critical":
        return "bg-red-900 text-red-200"
      case "high":
        return "bg-orange-900 text-orange-200"
      case "medium":
        return "bg-yellow-900 text-yellow-200"
      default:
        return "bg-green-900 text-green-200"
    }
  }

  const getAssignedUserName = (userId?: string) => {
    if (!userId) return "Unassigned"
    const user = state.users.find((u) => u.id === userId)
    return user?.name || "Unknown"
  }

  return (
    <Card className="bg-slate-800 border-slate-700 h-full flex flex-col">
      <CardHeader className="pb-3">
        <CardTitle className="text-white">Bugs ({filteredBugs.length})</CardTitle>
        <CardDescription className="text-slate-400 text-xs">Click on a bug to view details</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 overflow-hidden flex flex-col">
        <div className="space-y-2 overflow-y-auto flex-1">
          {filteredBugs.length === 0 ? (
            <p className="text-slate-400 text-center py-8 text-sm">No bugs found</p>
          ) : (
            filteredBugs.map((bug) => (
              <button
                key={bug.id}
                onClick={() => onSelectBug(bug.id)}
                className={`w-full text-left p-3 rounded-lg border transition-all hover:shadow-md ${
                  selectedBugId === bug.id
                    ? "bg-slate-700 border-blue-500 shadow-lg"
                    : "bg-slate-700 border-slate-600 hover:border-slate-500"
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      {getStatusIcon(bug.status)}
                      <h3 className="font-medium text-white truncate text-sm">{bug.title}</h3>
                    </div>
                    <p className="text-xs text-slate-400 truncate">{bug.description}</p>
                    <div className="flex items-center gap-2 mt-2 text-xs text-slate-400">
                      <span>Assigned to: {getAssignedUserName(bug.assignedTo)}</span>
                    </div>
                  </div>
                  <div className="flex gap-1 flex-shrink-0">
                    <span
                      className={`px-2 py-1 rounded text-xs font-medium whitespace-nowrap ${getPriorityColor(bug.priority)}`}
                    >
                      {bug.priority}
                    </span>
                  </div>
                </div>
              </button>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  )
}
