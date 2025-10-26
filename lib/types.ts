export type UserRole = "developer" | "manager" | "admin"
export type BugStatus = "open" | "in-progress" | "resolved" | "closed" | "reopened"
export type BugPriority = "low" | "medium" | "high" | "critical"
export type ApprovalStatus = "pending" | "approved" | "rejected"

export interface User {
  id: string
  email: string
  name: string
  role: UserRole
  avatar?: string
  createdAt: Date
}

export interface Bug {
  id: string
  title: string
  description: string
  status: BugStatus
  priority: BugPriority
  createdBy: string
  assignedTo?: string
  createdAt: Date
  updatedAt: Date
  dueDate?: Date
  tags: string[]
  attachments: string[]
}

export interface Comment {
  id: string
  bugId: string
  userId: string
  content: string
  createdAt: Date
  updatedAt: Date
}

export interface TimeEntry {
  id: string
  bugId: string
  userId: string
  duration: number // in minutes
  description: string
  date: Date
  createdAt: Date
}

export interface Approval {
  id: string
  bugId: string
  requestedBy: string
  reviewedBy?: string
  status: ApprovalStatus
  comments?: string
  createdAt: Date
  updatedAt: Date
}

export interface DashboardStats {
  totalBugs: number
  openBugs: number
  resolvedBugs: number
  averageResolutionTime: number
  bugsAssignedToMe: number
  pendingApprovals: number
}
