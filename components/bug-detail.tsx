"use client"

import { useBugs } from "@/hooks/use-bugs"
import { useAppContext } from "@/lib/context"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useState } from "react"
import { X, Send, Clock, MessageSquare, CheckCircle2 } from "lucide-react"

interface BugDetailProps {
  bugId: string | null
  onClose: () => void
}

const statuses = ["open", "in-progress", "resolved", "closed", "reopened"]
const priorities = ["low", "medium", "high", "critical"]

export function BugDetail({ bugId, onClose }: BugDetailProps) {
  const { getBugById, updateBug } = useBugs()
  const { state, dispatch } = useAppContext()
  const bug = bugId ? getBugById(bugId) : null
  const [isEditing, setIsEditing] = useState(false)
  const [editedBug, setEditedBug] = useState(bug)

  const [newComment, setNewComment] = useState("")
  const [newTimeEntry, setNewTimeEntry] = useState({ duration: "", description: "" })
  const [showTimeForm, setShowTimeForm] = useState(false)

  if (!bug) {
    return (
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white">Bug Details</CardTitle>
          <CardDescription className="text-slate-400">Select a bug to view details</CardDescription>
        </CardHeader>
      </Card>
    )
  }

  const createdBy = state.users.find((u) => u.id === bug.createdBy)
  const assignedTo = state.users.find((u) => u.id === bug.assignedTo)
  const comments = state.comments.filter((c) => c.bugId === bug.id)
  const timeEntries = state.timeEntries.filter((t) => t.bugId === bug.id)
  const approvals = state.approvals.filter((a) => a.bugId === bug.id)
  const totalTimeSpent = timeEntries.reduce((sum, t) => sum + t.duration, 0)

  const handleSave = () => {
    if (editedBug) {
      updateBug(bug.id, editedBug)
      setIsEditing(false)
    }
  }

  const handleAddComment = () => {
    if (newComment.trim()) {
      dispatch({
        type: "ADD_COMMENT",
        payload: {
          id: `comment-${Date.now()}`,
          bugId: bug.id,
          userId: state.currentUser?.id || "user-1",
          content: newComment,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      })
      setNewComment("")
    }
  }

  const handleAddTimeEntry = () => {
    if (newTimeEntry.duration && newTimeEntry.description.trim()) {
      dispatch({
        type: "ADD_TIME_ENTRY",
        payload: {
          id: `time-${Date.now()}`,
          bugId: bug.id,
          userId: state.currentUser?.id || "user-1",
          duration: Number.parseInt(newTimeEntry.duration),
          description: newTimeEntry.description,
          date: new Date(),
          createdAt: new Date(),
        },
      })
      setNewTimeEntry({ duration: "", description: "" })
      setShowTimeForm(false)
    }
  }

  const handleUpdateApproval = (approvalId: string, newStatus: "approved" | "rejected") => {
    const approval = state.approvals.find((a) => a.id === approvalId)
    if (approval) {
      dispatch({
        type: "UPDATE_APPROVAL",
        payload: {
          ...approval,
          status: newStatus,
          reviewedBy: state.currentUser?.id,
          updatedAt: new Date(),
        },
      })
    }
  }

  return (
    <Card className="bg-slate-800 border-slate-700">
      <CardHeader className="flex flex-row items-start justify-between">
        <div className="flex-1">
          <CardTitle className="text-white">{bug.title}</CardTitle>
          <CardDescription className="text-slate-400">ID: {bug.id}</CardDescription>
        </div>
        <Button onClick={onClose} variant="ghost" size="sm" className="text-slate-400 hover:text-white">
          <X className="w-4 h-4" />
        </Button>
      </CardHeader>
      <CardContent className="space-y-6 max-h-[800px] overflow-y-auto">
        {/* Description */}
        <div>
          <h3 className="text-sm font-medium text-slate-300 mb-2">Description</h3>
          <p className="text-slate-400">{bug.description}</p>
        </div>

        {/* Status and Priority */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium text-slate-300 block mb-2">Status</label>
            {isEditing ? (
              <select
                value={editedBug?.status || ""}
                onChange={(e) => setEditedBug(editedBug ? { ...editedBug, status: e.target.value as any } : null)}
                className="w-full bg-slate-700 border border-slate-600 text-white rounded px-3 py-2"
              >
                {statuses.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            ) : (
              <span className="inline-block px-3 py-1 rounded bg-blue-900 text-blue-200 text-sm font-medium">
                {bug.status}
              </span>
            )}
          </div>
          <div>
            <label className="text-sm font-medium text-slate-300 block mb-2">Priority</label>
            {isEditing ? (
              <select
                value={editedBug?.priority || ""}
                onChange={(e) => setEditedBug(editedBug ? { ...editedBug, priority: e.target.value as any } : null)}
                className="w-full bg-slate-700 border border-slate-600 text-white rounded px-3 py-2"
              >
                {priorities.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            ) : (
              <span className="inline-block px-3 py-1 rounded bg-orange-900 text-orange-200 text-sm font-medium">
                {bug.priority}
              </span>
            )}
          </div>
        </div>

        {/* Assignment */}
        <div>
          <label className="text-sm font-medium text-slate-300 block mb-2">Assigned To</label>
          {isEditing ? (
            <select
              value={editedBug?.assignedTo || ""}
              onChange={(e) =>
                setEditedBug(editedBug ? { ...editedBug, assignedTo: e.target.value || undefined } : null)
              }
              className="w-full bg-slate-700 border border-slate-600 text-white rounded px-3 py-2"
            >
              <option value="">Unassigned</option>
              {state.users.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.name}
                </option>
              ))}
            </select>
          ) : (
            <p className="text-slate-400">{assignedTo?.name || "Unassigned"}</p>
          )}
        </div>

        {/* Metadata */}
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-slate-400">Created by</p>
            <p className="text-white font-medium">{createdBy?.name}</p>
          </div>
          <div>
            <p className="text-slate-400">Created on</p>
            <p className="text-white font-medium">{bug.createdAt.toLocaleDateString()}</p>
          </div>
        </div>

        {/* Time Tracking */}
        <div className="border-t border-slate-700 pt-4">
          <div className="flex items-center gap-2 mb-3">
            <Clock className="w-4 h-4 text-blue-400" />
            <h3 className="text-sm font-medium text-slate-300">Time Spent</h3>
          </div>
          <p className="text-white font-medium mb-3">
            {Math.floor(totalTimeSpent / 60)} hours {totalTimeSpent % 60} minutes
          </p>

          {/* Time Entries List */}
          {timeEntries.length > 0 && (
            <div className="space-y-2 mb-3 bg-slate-700 p-3 rounded">
              {timeEntries.map((entry) => {
                const entryUser = state.users.find((u) => u.id === entry.userId)
                return (
                  <div key={entry.id} className="text-xs text-slate-400">
                    <p className="font-medium text-slate-300">{entryUser?.name}</p>
                    <p>{entry.description}</p>
                    <p className="text-slate-500">{entry.duration} minutes</p>
                  </div>
                )
              })}
            </div>
          )}

          {/* Add Time Entry Form */}
          {showTimeForm ? (
            <div className="space-y-2 bg-slate-700 p-3 rounded">
              <Input
                type="number"
                placeholder="Duration (minutes)"
                value={newTimeEntry.duration}
                onChange={(e) => setNewTimeEntry({ ...newTimeEntry, duration: e.target.value })}
                className="bg-slate-600 border-slate-500 text-white placeholder:text-slate-500 text-sm"
                min="1"
              />
              <Input
                type="text"
                placeholder="What did you work on?"
                value={newTimeEntry.description}
                onChange={(e) => setNewTimeEntry({ ...newTimeEntry, description: e.target.value })}
                className="bg-slate-600 border-slate-500 text-white placeholder:text-slate-500 text-sm"
              />
              <div className="flex gap-2">
                <Button
                  onClick={handleAddTimeEntry}
                  disabled={!newTimeEntry.duration || !newTimeEntry.description}
                  size="sm"
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-xs disabled:opacity-50"
                >
                  <Clock className="w-3 h-3 mr-1" />
                  Log Time
                </Button>
                <Button
                  onClick={() => setShowTimeForm(false)}
                  size="sm"
                  variant="outline"
                  className="flex-1 text-slate-300 bg-transparent text-xs"
                >
                  Cancel
                </Button>
              </div>
            </div>
          ) : (
            <Button
              onClick={() => setShowTimeForm(true)}
              size="sm"
              variant="outline"
              className="w-full text-slate-300 bg-transparent text-xs"
            >
              + Log Time
            </Button>
          )}
        </div>

        {/* Comments */}
        <div className="border-t border-slate-700 pt-4">
          <div className="flex items-center gap-2 mb-3">
            <MessageSquare className="w-4 h-4 text-green-400" />
            <h3 className="text-sm font-medium text-slate-300">Comments ({comments.length})</h3>
          </div>

          {/* Comments List */}
          <div className="space-y-2 mb-3 max-h-[150px] overflow-y-auto">
            {comments.length === 0 ? (
              <p className="text-slate-400 text-sm">No comments yet</p>
            ) : (
              comments.map((comment) => {
                const commentUser = state.users.find((u) => u.id === comment.userId)
                return (
                  <div key={comment.id} className="bg-slate-700 p-2 rounded text-sm">
                    <p className="text-slate-300 font-medium text-xs">{commentUser?.name}</p>
                    <p className="text-slate-400">{comment.content}</p>
                  </div>
                )
              })
            )}
          </div>

          {/* Add Comment Form */}
          <div className="flex gap-2">
            <Input
              type="text"
              placeholder="Add a comment..."
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === "Enter") {
                  handleAddComment()
                }
              }}
              className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-500 text-sm flex-1"
            />
            <Button
              onClick={handleAddComment}
              disabled={!newComment.trim()}
              size="sm"
              className="bg-green-600 hover:bg-green-700 text-white disabled:opacity-50"
            >
              <Send className="w-3 h-3" />
            </Button>
          </div>
        </div>

        {/* Approvals */}
        {approvals.length > 0 && (
          <div className="border-t border-slate-700 pt-4">
            <div className="flex items-center gap-2 mb-3">
              <CheckCircle2 className="w-4 h-4 text-purple-400" />
              <h3 className="text-sm font-medium text-slate-300">Approvals ({approvals.length})</h3>
            </div>

            <div className="space-y-2">
              {approvals.map((approval) => {
                const requestedByUser = state.users.find((u) => u.id === approval.requestedBy)
                const reviewedByUser = approval.reviewedBy
                  ? state.users.find((u) => u.id === approval.reviewedBy)
                  : null

                return (
                  <div key={approval.id} className="bg-slate-700 p-3 rounded text-sm">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-slate-300 font-medium">{requestedByUser?.name} requested approval</p>
                      <span
                        className={`px-2 py-1 rounded text-xs font-medium ${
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
                    {approval.comments && <p className="text-slate-400 mb-2">{approval.comments}</p>}
                    {reviewedByUser && <p className="text-xs text-slate-500">Reviewed by {reviewedByUser.name}</p>}

                    {/* Approval Actions */}
                    {approval.status === "pending" && (
                      <div className="flex gap-2 mt-2">
                        <Button
                          onClick={() => handleUpdateApproval(approval.id, "approved")}
                          size="sm"
                          className="flex-1 bg-green-600 hover:bg-green-700 text-white text-xs"
                        >
                          Approve
                        </Button>
                        <Button
                          onClick={() => handleUpdateApproval(approval.id, "rejected")}
                          size="sm"
                          className="flex-1 bg-red-600 hover:bg-red-700 text-white text-xs"
                        >
                          Reject
                        </Button>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {/* Edit Button */}
        <div className="border-t border-slate-700 pt-4 flex gap-2">
          {isEditing ? (
            <>
              <Button onClick={handleSave} className="flex-1 bg-blue-600 hover:bg-blue-700">
                Save Changes
              </Button>
              <Button
                onClick={() => setIsEditing(false)}
                variant="outline"
                className="flex-1 text-slate-300 bg-transparent"
              >
                Cancel
              </Button>
            </>
          ) : (
            <Button onClick={() => setIsEditing(true)} className="w-full bg-blue-600 hover:bg-blue-700">
              Edit Bug
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
