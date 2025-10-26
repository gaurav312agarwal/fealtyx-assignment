"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/hooks/use-auth"
import { useAppContext } from "@/lib/context"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { calculateDashboardStats } from "@/lib/store"
import { ApprovalList } from "@/components/approval-list"
import { ApprovalDetail } from "@/components/approval-detail"
import { TeamPerformance } from "@/components/team-performance"

export default function ManagerPage() {
  const router = useRouter()
  const { currentUser, logout } = useAuth()
  const { state } = useAppContext()
  const stats = calculateDashboardStats(state)
  const [selectedApprovalId, setSelectedApprovalId] = useState<string | null>(null)

  useEffect(() => {
    if (!currentUser) {
      router.push("/")
    } else if (currentUser.role !== "manager") {
      router.push("/dashboard")
    }
  }, [currentUser, router])

  if (!currentUser || currentUser.role !== "manager") {
    return null
  }

  const handleLogout = () => {
    logout()
    localStorage.removeItem("user")
    router.push("/")
  }

  const pendingApprovals = state.approvals.filter((a) => a.status === "pending")
  const approvedCount = state.approvals.filter((a) => a.status === "approved").length
  const rejectedCount = state.approvals.filter((a) => a.status === "rejected").length

  return (
    <div className="min-h-screen bg-slate-900">
      {/* Header */}
      <header className="bg-slate-800 border-b border-slate-700 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">Manager Dashboard</h1>
            <p className="text-sm text-slate-400">Welcome, {currentUser.name}</p>
          </div>
          <div className="flex gap-2">
            <Button
              onClick={() => router.push("/dashboard")}
              variant="outline"
              className="text-slate-300 bg-transparent"
            >
              Developer View
            </Button>
            <Button onClick={handleLogout} variant="outline" className="text-slate-300 bg-transparent">
              Logout
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-slate-400">Pending Approvals</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-yellow-400">{pendingApprovals.length}</div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-slate-400">Approved</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-400">{approvedCount}</div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-slate-400">Rejected</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-red-400">{rejectedCount}</div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-slate-400">Total Bugs</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-400">{stats.totalBugs}</div>
            </CardContent>
          </Card>
        </div>

        {/* Main Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Approvals */}
          <div className="lg:col-span-2 space-y-6">
            <ApprovalList onSelectApproval={setSelectedApprovalId} selectedApprovalId={selectedApprovalId} />
          </div>

          {/* Right Column - Detail and Performance */}
          <div className="space-y-6">
            <ApprovalDetail approvalId={selectedApprovalId} onClose={() => setSelectedApprovalId(null)} />
          </div>
        </div>

        {/* Team Performance */}
        <div className="mt-8">
          <TeamPerformance />
        </div>
      </main>
    </div>
  )
}
