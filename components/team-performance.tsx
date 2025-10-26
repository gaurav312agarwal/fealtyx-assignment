"use client"

import { useAppContext } from "@/lib/context"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function TeamPerformance() {
  const { state } = useAppContext()

  const getTeamStats = () => {
    const stats = state.users.map((user) => {
      const assignedBugs = state.bugs.filter((b) => b.assignedTo === user.id)
      const resolvedBugs = assignedBugs.filter((b) => b.status === "resolved")
      const openBugs = assignedBugs.filter((b) => b.status === "open")
      const timeEntries = state.timeEntries.filter((t) => t.userId === user.id)
      const totalTime = timeEntries.reduce((sum, t) => sum + t.duration, 0)

      return {
        user,
        assignedBugs: assignedBugs.length,
        resolvedBugs: resolvedBugs.length,
        openBugs: openBugs.length,
        totalTime,
        resolutionRate: assignedBugs.length > 0 ? Math.round((resolvedBugs.length / assignedBugs.length) * 100) : 0,
      }
    })

    return stats.sort((a, b) => b.resolvedBugs - a.resolvedBugs)
  }

  const teamStats = getTeamStats()

  return (
    <Card className="bg-slate-800 border-slate-700">
      <CardHeader>
        <CardTitle className="text-white">Team Performance</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {teamStats.map((stat) => (
            <div key={stat.user.id} className="bg-slate-700 p-4 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-medium text-white">{stat.user.name}</h3>
                <span className="text-sm text-slate-400">{stat.user.role}</span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div>
                  <p className="text-slate-400">Assigned</p>
                  <p className="text-white font-medium">{stat.assignedBugs}</p>
                </div>
                <div>
                  <p className="text-slate-400">Resolved</p>
                  <p className="text-green-400 font-medium">{stat.resolvedBugs}</p>
                </div>
                <div>
                  <p className="text-slate-400">Open</p>
                  <p className="text-red-400 font-medium">{stat.openBugs}</p>
                </div>
                <div>
                  <p className="text-slate-400">Resolution Rate</p>
                  <p className="text-blue-400 font-medium">{stat.resolutionRate}%</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
