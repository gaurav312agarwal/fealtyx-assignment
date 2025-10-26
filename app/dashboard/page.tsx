"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/hooks/use-auth"
import { useBugs } from "@/hooks/use-bugs"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { calculateDashboardStats } from "@/lib/store"
import { useAppContext } from "@/lib/context"
import { BugFilters } from "@/components/bug-filters"
import { BugList } from "@/components/bug-list"
import { BugDetail } from "@/components/bug-detail"
import { TimeReport } from "@/components/time-report"
import { CreateBugForm } from "@/components/create-bug-form"

export default function DashboardPage() {
  const router = useRouter()
  const { currentUser, logout } = useAuth()
  const { filteredBugs } = useBugs()
  const { state } = useAppContext()
  const stats = calculateDashboardStats(state)
  const [selectedBugId, setSelectedBugId] = useState<string | null>(null)

  useEffect(() => {
    if (!currentUser) {
      router.push("/")
    }
  }, [currentUser, router])

  if (!currentUser) {
    return null
  }

  const handleLogout = () => {
    logout()
    localStorage.removeItem("user")
    router.push("/")
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 border-b border-primary/20 sticky top-0 z-50 shadow-lg backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
                <span className="text-lg font-bold text-white">✓</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold gradient-text">TaskFlow</h1>
                <p className="text-xs text-slate-400">Welcome, {currentUser.name}</p>
              </div>
            </div>
          </div>
          <Button
            onClick={handleLogout}
            variant="outline"
            className="text-slate-300 bg-slate-800/50 hover:bg-slate-700 border-slate-700 hover:border-primary/50 transition-all"
          >
            Logout
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card className="bg-gradient-to-br from-slate-800 to-slate-900 border-primary/20 card-hover">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-slate-400">Total Bugs</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold gradient-text">{stats.totalBugs}</div>
              <p className="text-xs text-slate-500 mt-1">All tracked issues</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-red-900/20 to-slate-900 border-red-500/20 card-hover">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-slate-400">Open Bugs</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-red-400">{stats.openBugs}</div>
              <p className="text-xs text-slate-500 mt-1">Needs attention</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-primary/20 to-slate-900 border-primary/20 card-hover">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-slate-400">Assigned to Me</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-primary">{stats.bugsAssignedToMe}</div>
              <p className="text-xs text-slate-500 mt-1">Your tasks</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-900/20 to-slate-900 border-green-500/20 card-hover">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-slate-400">Resolved</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-400">{stats.resolvedBugs}</div>
              <p className="text-xs text-slate-500 mt-1">Completed</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Left Column - Filters and List */}
          <div className="lg:col-span-2 space-y-6">
            <CreateBugForm />
            <BugFilters />
            <div className="h-[500px]">
              <BugList onSelectBug={setSelectedBugId} selectedBugId={selectedBugId} />
            </div>
          </div>

          {/* Right Column - Detail View */}
          <div>
            <BugDetail bugId={selectedBugId} onClose={() => setSelectedBugId(null)} />
          </div>
        </div>

        {/* Time Tracking Reports */}
        <div className="mt-8">
          <h2 className="text-xl font-bold gradient-text mb-6">Time Tracking Reports</h2>
          <TimeReport />
        </div>
      </main>
    </div>
  )
}
