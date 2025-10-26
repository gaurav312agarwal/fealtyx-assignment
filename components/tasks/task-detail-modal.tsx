"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useTaskStore, type Task } from "@/lib/store"

interface TaskDetailModalProps {
  task: Task
  userRole: "developer" | "manager"
  userEmail: string
  onClose: () => void
}

export default function TaskDetailModal({ task, userRole, userEmail, onClose }: TaskDetailModalProps) {
  const { updateTask, deleteTask } = useTaskStore()
  const [isEditing, setIsEditing] = useState(false)

  const handleStatusChange = (newStatus: string) => {
    updateTask(task.id, { status: newStatus as any })
  }

  const handleDelete = () => {
    if (confirm("Are you sure you want to delete this task?")) {
      deleteTask(task.id)
      onClose()
    }
  }

  const handleApprove = () => {
    updateTask(task.id, { status: "closed" })
  }

  const handleReopen = () => {
    updateTask(task.id, { status: "open" })
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <Card className="w-full max-w-2xl bg-slate-800 border-slate-700 max-h-[90vh] overflow-y-auto">
        <CardHeader className="flex flex-row items-start justify-between">
          <div>
            <CardTitle className="text-white">{task.title}</CardTitle>
            <p className="text-slate-400 text-sm mt-1">ID: {task.id}</p>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white text-2xl leading-none">
            ×
          </button>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Description */}
          <div>
            <h3 className="text-slate-300 font-semibold mb-2">Description</h3>
            <p className="text-slate-400">{task.description}</p>
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-slate-400 text-sm">Priority</p>
              <p className="text-white font-semibold capitalize">{task.priority}</p>
            </div>
            <div>
              <p className="text-slate-400 text-sm">Status</p>
              <p className="text-white font-semibold capitalize">{task.status.replace("-", " ")}</p>
            </div>
            <div>
              <p className="text-slate-400 text-sm">Assignee</p>
              <p className="text-white font-semibold">{task.assignee}</p>
            </div>
            <div>
              <p className="text-slate-400 text-sm">Created By</p>
              <p className="text-white font-semibold">{task.createdBy}</p>
            </div>
            <div>
              <p className="text-slate-400 text-sm">Time Spent</p>
              <p className="text-white font-semibold">{task.timeSpent} min</p>
            </div>
            <div>
              <p className="text-slate-400 text-sm">Estimated Time</p>
              <p className="text-white font-semibold">{task.estimatedTime} min</p>
            </div>
          </div>

          {/* Tags */}
          {task.tags.length > 0 && (
            <div>
              <p className="text-slate-400 text-sm mb-2">Tags</p>
              <div className="flex flex-wrap gap-2">
                {task.tags.map((tag) => (
                  <span key={tag} className="px-2 py-1 bg-slate-700 text-slate-300 text-xs rounded">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="space-y-3 pt-4 border-t border-slate-700">
            {userRole === "developer" && task.assignee === userEmail && (
              <>
                {task.status === "open" && (
                  <Button
                    onClick={() => handleStatusChange("in-progress")}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                  >
                    Start Working
                  </Button>
                )}
                {task.status === "in-progress" && (
                  <Button
                    onClick={() => handleStatusChange("pending-approval")}
                    className="w-full bg-green-600 hover:bg-green-700 text-white"
                  >
                    Mark as Complete
                  </Button>
                )}
                {task.status !== "closed" && (
                  <Button onClick={handleDelete} variant="destructive" className="w-full">
                    Delete Task
                  </Button>
                )}
              </>
            )}

            {userRole === "manager" && (
              <>
                {task.status === "pending-approval" && (
                  <div className="flex gap-2">
                    <Button onClick={handleApprove} className="flex-1 bg-green-600 hover:bg-green-700 text-white">
                      Approve
                    </Button>
                    <Button onClick={handleReopen} className="flex-1 bg-orange-600 hover:bg-orange-700 text-white">
                      Reopen
                    </Button>
                  </div>
                )}
              </>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
