"use client"

import { useAppContext } from "@/lib/context"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"

export function TimeReport() {
  const { state } = useAppContext()

  // Calculate time spent per user
  const userTimeData = state.users.map((user) => {
    const userTimeEntries = state.timeEntries.filter((t) => t.userId === user.id)
    const totalMinutes = userTimeEntries.reduce((sum, t) => sum + t.duration, 0)
    const hours = Math.round((totalMinutes / 60) * 10) / 10

    return {
      name: user.name,
      hours,
      entries: userTimeEntries.length,
    }
  })

  // Calculate time spent per bug
  const bugTimeData = state.bugs
    .map((bug) => {
      const bugTimeEntries = state.timeEntries.filter((t) => t.bugId === bug.id)
      const totalMinutes = bugTimeEntries.reduce((sum, t) => sum + t.duration, 0)
      const hours = Math.round((totalMinutes / 60) * 10) / 10

      return {
        name: bug.title.substring(0, 20),
        hours,
        bugId: bug.id,
      }
    })
    .filter((b) => b.hours > 0)
    .sort((a, b) => b.hours - a.hours)
    .slice(0, 10)

  // Calculate time by priority
  const priorityTimeData = ["critical", "high", "medium", "low"].map((priority) => {
    const bugsWithPriority = state.bugs.filter((b) => b.priority === priority)
    const totalMinutes = bugsWithPriority.reduce((sum, bug) => {
      const bugTime = state.timeEntries.filter((t) => t.bugId === bug.id).reduce((s, t) => s + t.duration, 0)
      return sum + bugTime
    }, 0)
    const hours = Math.round((totalMinutes / 60) * 10) / 10

    return {
      priority: priority.charAt(0).toUpperCase() + priority.slice(1),
      hours,
    }
  })

  return (
    <div className="space-y-6">
      {/* Time by User */}
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white">Time Spent by Team Member</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={userTimeData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
              <XAxis dataKey="name" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip
                contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #475569" }}
                labelStyle={{ color: "#f1f5f9" }}
              />
              <Legend />
              <Bar dataKey="hours" fill="#3b82f6" name="Hours" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Time by Priority */}
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white">Time Spent by Priority</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={priorityTimeData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
              <XAxis dataKey="priority" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip
                contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #475569" }}
                labelStyle={{ color: "#f1f5f9" }}
              />
              <Legend />
              <Bar dataKey="hours" fill="#8b5cf6" name="Hours" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Top Bugs by Time */}
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white">Top 10 Bugs by Time Spent</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {bugTimeData.length === 0 ? (
              <p className="text-slate-400 text-center py-8">No time entries recorded</p>
            ) : (
              bugTimeData.map((bug, index) => (
                <div key={bug.bugId} className="flex items-center justify-between bg-slate-700 p-3 rounded">
                  <div className="flex items-center gap-3">
                    <span className="text-slate-400 font-medium">{index + 1}</span>
                    <span className="text-white">{bug.name}</span>
                  </div>
                  <span className="text-blue-400 font-medium">{bug.hours}h</span>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
