"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import TaskDetailModal from "./task-detail-modal"
import type { Task } from "@/lib/store"

interface TaskListProps {
  tasks: Task[]
  userRole: "developer" | "manager"
  userEmail: string
}

export default function TaskList({ tasks, userRole, userEmail }: TaskListProps) {
  const [selectedTask, setSelectedTask] = useState<Task | null>(null)

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "critical":
        return "text-red-400"
      case "high":
        return "text-orange-400"
      case "medium":
        return "text-yellow-400"
      case "low":
        return "text-green-400"
      default:
        return "text-slate-400"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "open":
        return "bg-slate-700"
      case "in-progress":
        return "bg-blue-700"
      case "pending-approval":
        return "bg-orange-700"
      case "closed":
        return "bg-green-700"
      default:
        return "bg-slate-700"
    }
  }

  return (
    <>
      <div className="space-y-3">
        {tasks.length === 0 ? (
          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="pt-6 text-center text-slate-400">No tasks found</CardContent>
          </Card>
        ) : (
          tasks.map((task) => (
            <Card
              key={task.id}
              className="bg-slate-800 border-slate-700 hover:border-slate-600 cursor-pointer transition"
              onClick={() => setSelectedTask(task)}
            >
              <CardContent className="pt-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <h3 className="text-white font-semibold truncate">{task.title}</h3>
                    <p className="text-slate-400 text-sm mt-1 line-clamp-2">{task.description}</p>
                    <div className="flex flex-wrap gap-2 mt-3">
                      {task.tags.map((tag) => (
                        <span key={tag} className="inline-block px-2 py-1 bg-slate-700 text-slate-300 text-xs rounded">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <span className={`text-xs font-semibold ${getPriorityColor(task.priority)}`}>
                      {task.priority.toUpperCase()}
                    </span>
                    <span className={`${getStatusColor(task.status)} text-white text-xs px-2 py-1 rounded`}>
                      {task.status.replace("-", " ").toUpperCase()}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>

      {selectedTask && (
        <TaskDetailModal
          task={selectedTask}
          userRole={userRole}
          userEmail={userEmail}
          onClose={() => setSelectedTask(null)}
        />
      )}
    </>
  )
}
