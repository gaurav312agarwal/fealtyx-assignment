"use client"

import { useAppContext } from "@/lib/context"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import { X } from "lucide-react"

interface ApprovalDetailProps {
  approvalId: string | null
  onClose: () => void
}

export function ApprovalDetail({ approvalId, onClose }: ApprovalDetailProps) {
  const { state, dispatch } = useAppContext()
  const approval = approvalId ? state.approvals.find((a) => a.id === approvalId) : null
  const [reviewComments, setReviewComments] = useState(approval?.comments || "")

  if (!approval) {
    return (
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white">Approval Details</CardTitle>
          <CardDescription className="text-slate-400">Select an approval to review</CardDescription>
        </CardHeader>
      </Card>
    )
  }

  const bug = state.bugs.find((b) => b.id === approval.bugId)
  const requestedByUser = state.users.find((u) => u.id === approval.requestedBy)
  const reviewedByUser = approval.reviewedBy ? state.users.find((u) => u.id === approval.reviewedBy) : null

  const handleApprove = () => {
    dispatch({
      type: "UPDATE_APPROVAL",
      payload: {
        ...approval,
        status: "approved",
        reviewedBy: state.currentUser?.id,
        comments: reviewComments,
        updatedAt: new Date(),
      },
    })
    onClose()
  }

  const handleReject = () => {
    dispatch({
      type: "UPDATE_APPROVAL",
      payload: {
        ...approval,
        status: "rejected",
        reviewedBy: state.currentUser?.id,
        comments: reviewComments,
        updatedAt: new Date(),
      },
    })
    onClose()
  }

  return (
    <Card className="bg-slate-800 border-slate-700">
      <CardHeader className="flex flex-row items-start justify-between">
        <div className="flex-1">
          <CardTitle className="text-white">Approval Review</CardTitle>
          <CardDescription className="text-slate-400">ID: {approval.id}</CardDescription>
        </div>
        <Button onClick={onClose} variant="ghost" size="sm" className="text-slate-400 hover:text-white">
          <X className="w-4 h-4" />
        </Button>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Bug Information */}
        <div>
          <h3 className="text-sm font-medium text-slate-300 mb-2">Bug</h3>
          <div className="bg-slate-700 p-3 rounded">
            <p className="font-medium text-white">{bug?.title}</p>
            <p className="text-sm text-slate-400 mt-1">{bug?.description}</p>
          </div>
        </div>

        {/* Request Information */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-sm font-medium text-slate-300 mb-1">Requested by</p>
            <p className="text-white">{requestedByUser?.name}</p>
          </div>
          <div>
            <p className="text-sm font-medium text-slate-300 mb-1">Requested on</p>
            <p className="text-white">{new Date(approval.createdAt).toLocaleDateString()}</p>
          </div>
        </div>

        {/* Status */}
        <div>
          <p className="text-sm font-medium text-slate-300 mb-2">Status</p>
          <span
            className={`inline-block px-3 py-1 rounded text-sm font-medium ${
              approval.status === "approved"
                ? "bg-green-900 text-green-200"
                : approval.status === "rejected"
                  ? "bg-red-900 text-red-200"
                  : "bg-yellow-900 text-yellow-200"
            }`}
          >
            {approval.status}
          </span>
        </div>

        {/* Review Information */}
        {approval.reviewedBy && (
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm font-medium text-slate-300 mb-1">Reviewed by</p>
              <p className="text-white">{reviewedByUser?.name}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-slate-300 mb-1">Reviewed on</p>
              <p className="text-white">{new Date(approval.updatedAt).toLocaleDateString()}</p>
            </div>
          </div>
        )}

        {/* Comments */}
        <div>
          <label className="text-sm font-medium text-slate-300 block mb-2">Review Comments</label>
          <textarea
            value={reviewComments}
            onChange={(e) => setReviewComments(e.target.value)}
            disabled={approval.status !== "pending"}
            className="w-full bg-slate-700 border border-slate-600 text-white rounded px-3 py-2 disabled:opacity-50"
            rows={4}
            placeholder="Add your review comments..."
          />
        </div>

        {/* Action Buttons */}
        {approval.status === "pending" && (
          <div className="flex gap-2">
            <Button onClick={handleApprove} className="flex-1 bg-green-600 hover:bg-green-700">
              Approve
            </Button>
            <Button onClick={handleReject} className="flex-1 bg-red-600 hover:bg-red-700">
              Reject
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
