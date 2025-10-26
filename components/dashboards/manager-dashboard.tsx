"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import TaskList from "@/components/tasks/task-list"
import TrendChart from "@/components/analytics/trend-chart"
import { useTaskStore } from "@/lib/store"

interface ManagerDashboardProps {
  user: { email: string; role: string }
  onLogout: () => void
}

export default function ManagerDashboard({ user, onLogout }: ManagerDashboardProps) {
  const [filterStatus, setFilterStatus] = useState<string>("")
  const { tasks } = useTaskStore()

  const filteredTasks = tasks.filter((t) => {
    if (filterStatus && t.status !== filterStatus) return false
    return true
  })

  const stats = {
    total: tasks.length,
    open: tasks.filter((t) => t.status === "open").length,
    inProgress: tasks.filter((t) => t.status === "in-progress").length,
    pendingApproval: tasks.filter((t) => t.status === "pending-approval").length,
    closed: tasks.filter((t) => t.status === "closed").length,
  }

  return (
    <div className="min-h-screen bg-slate-900">
      {/* Header */}
      <header className="bg-slate-800 border-b border-slate-700 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-white">Manager Dashboard</h1>
            <p className="text-slate-400 text-sm">{user.email}</p>
          </div>
          <Button onClick={onLogout} variant="outline" className="text-slate-300 bg-transparent">
            Logout
          </Button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
          {[
            { label: "Total", value: stats.total, color: "bg-blue-600" },
            { label: "Open", value: stats.open, color: "bg-yellow-600" },
            { label: "In Progress", value: stats.inProgress, color: "bg-purple-600" },
            { label: "Pending", value: stats.pendingApproval, color: "bg-orange-600" },
            { label: "Closed", value: stats.closed, color: "bg-green-600" },
          ].map((stat) => (
            <Card key={stat.label} className="bg-slate-800 border-slate-700">
              <CardContent className="pt-6">
                <div className={`${stat.color} text-white rounded-lg p-4 text-center`}>
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className="text-sm opacity-90">{stat.label}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Filter */}
            <div className="flex gap-2">
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-3 py-2 bg-slate-800 border border-slate-700 rounded text-slate-300 text-sm"
              >
                <option value="">All Status</option>
                <option value="open">Open</option>
                <option value="in-progress">In Progress</option>
                <option value="pending-approval">Pending Approval</option>
                <option value="closed">Closed</option>
              </select>
            </div>

            {/* Task List */}
            <TaskList tasks={filteredTasks} userRole="manager" userEmail={user.email} />
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <TrendChart tasks={tasks} />
          </div>
        </div>
      </main>
    </div>
  )
}
