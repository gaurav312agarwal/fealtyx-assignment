"use client"

import { useAppContext } from "@/lib/context"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, XCircle, Clock } from "lucide-react"

interface ApprovalListProps {
  onSelectApproval: (approvalId: string) => void
  selectedApprovalId?: string
}

export function ApprovalList({ onSelectApproval, selectedApprovalId }: ApprovalListProps) {
  const { state } = useAppContext()

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "approved":
        return <CheckCircle className="w-4 h-4 text-green-400" />
      case "rejected":
        return <XCircle className="w-4 h-4 text-red-400" />
      case "pending":
        return <Clock className="w-4 h-4 text-yellow-400" />
      default:
        return null
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "approved":
        return "bg-green-900 text-green-200"
      case "rejected":
        return "bg-red-900 text-red-200"
      case "pending":
        return "bg-yellow-900 text-yellow-200"
      default:
        return "bg-slate-700 text-slate-200"
    }
  }

  const getUserName = (userId: string) => {
    const user = state.users.find((u) => u.id === userId)
    return user?.name || "Unknown"
  }

  const getBugTitle = (bugId: string) => {
    const bug = state.bugs.find((b) => b.id === bugId)
    return bug?.title || "Unknown Bug"
  }

  const pendingApprovals = state.approvals.filter((a) => a.status === "pending")
  const allApprovals = state.approvals

  return (
    <Card className="bg-slate-800 border-slate-700">
      <CardHeader>
        <CardTitle className="text-white">Approvals</CardTitle>
        <CardDescription className="text-slate-400">
          {pendingApprovals.length} pending, {allApprovals.length} total
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-2 max-h-[600px] overflow-y-auto">
          {allApprovals.length === 0 ? (
            <p className="text-slate-400 text-center py-8">No approvals</p>
          ) : (
            allApprovals.map((approval) => (
              <button
                key={approval.id}
                onClick={() => onSelectApproval(approval.id)}
                className={`w-full text-left p-4 rounded-lg border transition-all ${
                  selectedApprovalId === approval.id
                    ? "bg-slate-700 border-blue-500"
                    : "bg-slate-700 border-slate-600 hover:border-slate-500"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      {getStatusIcon(approval.status)}
                      <h3 className="font-medium text-white truncate">{getBugTitle(approval.bugId)}</h3>
                    </div>
                    <p className="text-sm text-slate-400 truncate">Requested by: {getUserName(approval.requestedBy)}</p>
                    <div className="flex items-center gap-2 mt-2 text-xs text-slate-400">
                      <span>{new Date(approval.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                  <span
                    className={`px-2 py-1 rounded text-xs font-medium whitespace-nowrap ${getStatusColor(approval.status)}`}
                  >
                    {approval.status}
                  </span>
                </div>
              </button>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  )
}
