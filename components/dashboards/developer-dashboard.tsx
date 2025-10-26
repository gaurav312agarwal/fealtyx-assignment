"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import TaskList from "@/components/tasks/task-list"
import TaskForm from "@/components/tasks/task-form"
import TimeTracker from "@/components/time-tracker/time-tracker"
import { useTaskStore, type Task } from "@/lib/store"

interface DeveloperDashboardProps {
  user: { email: string; role: string }
  onLogout: () => void
}

export default function DeveloperDashboard({ user, onLogout }: DeveloperDashboardProps) {
  const [showTaskForm, setShowTaskForm] = useState(false)
  const [filterStatus, setFilterStatus] = useState<string>("")
  const [filterPriority, setFilterPriority] = useState<string>("")
  const { tasks, addTask } = useTaskStore()

  const developerTasks = tasks.filter((t) => t.assignee === user.email)

  const filteredTasks = developerTasks.filter((t) => {
    if (filterStatus && t.status !== filterStatus) return false
    if (filterPriority && t.priority !== filterPriority) return false
    return true
  })

  const handleAddTask = (taskData: Partial<Task>) => {
    const newTask: Task = {
      id: Date.now().toString(),
      title: taskData.title || "",
      description: taskData.description || "",
      priority: taskData.priority || "medium",
      status: "open",
      assignee: user.email,
      createdBy: user.email,
      createdAt: new Date(),
      dueDate: taskData.dueDate || new Date(),
      timeSpent: 0,
      estimatedTime: taskData.estimatedTime || 0,
      tags: taskData.tags || [],
    }
    addTask(newTask)
    setShowTaskForm(false)
  }

  return (
    <div className="min-h-screen bg-slate-900">
      {/* Header */}
      <header className="bg-slate-800 border-b border-slate-700 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-white">Developer Dashboard</h1>
            <p className="text-slate-400 text-sm">{user.email}</p>
          </div>
          <Button onClick={onLogout} variant="outline" className="text-slate-300 bg-transparent">
            Logout
          </Button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Controls */}
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
              <div className="flex gap-2">
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="px-3 py-2 bg-slate-800 border border-slate-700 rounded text-slate-300 text-sm"
                >
                  <option value="">All Status</option>
                  <option value="open">Open</option>
                  <option value="in-progress">In Progress</option>
                  <option value="closed">Closed</option>
                  <option value="pending-approval">Pending Approval</option>
                </select>
                <select
                  value={filterPriority}
                  onChange={(e) => setFilterPriority(e.target.value)}
                  className="px-3 py-2 bg-slate-800 border border-slate-700 rounded text-slate-300 text-sm"
                >
                  <option value="">All Priority</option>
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                  <option value="critical">Critical</option>
                </select>
              </div>
              <Button
                onClick={() => setShowTaskForm(!showTaskForm)}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                {showTaskForm ? "Cancel" : "New Task"}
              </Button>
            </div>

            {/* Task Form */}
            {showTaskForm && <TaskForm onSubmit={handleAddTask} onCancel={() => setShowTaskForm(false)} />}

            {/* Task List */}
            <TaskList tasks={filteredTasks} userRole="developer" userEmail={user.email} />
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <TimeTracker />
          </div>
        </div>
      </main>
    </div>
  )
}
