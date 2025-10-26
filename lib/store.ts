import type { Bug, Comment, TimeEntry, Approval, User, DashboardStats } from "./types"
import { mockBugs, mockComments, mockTimeEntries, mockApprovals, mockUsers } from "./mock-data"

export interface AppState {
  // Data
  bugs: Bug[]
  comments: Comment[]
  timeEntries: TimeEntry[]
  approvals: Approval[]
  users: User[]
  currentUser: User | null

  // UI State
  selectedBugId: string | null
  filters: {
    status: string[]
    priority: string[]
    assignedTo: string[]
  }
  searchQuery: string
  sortBy: "date" | "priority" | "status" | "title"
  sortOrder: "asc" | "desc"
  isLoading: boolean
  error: string | null
}

export const initialState: AppState = {
  bugs: mockBugs,
  comments: mockComments,
  timeEntries: mockTimeEntries,
  approvals: mockApprovals,
  users: mockUsers,
  currentUser: null,
  selectedBugId: null,
  filters: {
    status: [],
    priority: [],
    assignedTo: [],
  },
  searchQuery: "",
  sortBy: "date",
  sortOrder: "desc",
  isLoading: false,
  error: null,
}

export type AppAction =
  | { type: "SET_CURRENT_USER"; payload: User }
  | { type: "LOGOUT" }
  | { type: "SET_BUGS"; payload: Bug[] }
  | { type: "ADD_BUG"; payload: Bug }
  | { type: "UPDATE_BUG"; payload: Bug }
  | { type: "DELETE_BUG"; payload: string }
  | { type: "SET_SELECTED_BUG"; payload: string | null }
  | { type: "SET_FILTERS"; payload: AppState["filters"] }
  | { type: "SET_SEARCH_QUERY"; payload: string }
  | { type: "SET_SORT"; payload: { sortBy: AppState["sortBy"]; sortOrder: AppState["sortOrder"] } }
  | { type: "ADD_COMMENT"; payload: Comment }
  | { type: "ADD_TIME_ENTRY"; payload: TimeEntry }
  | { type: "UPDATE_APPROVAL"; payload: Approval }
  | { type: "SET_LOADING"; payload: boolean }
  | { type: "SET_ERROR"; payload: string | null }

export function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case "SET_CURRENT_USER":
      return { ...state, currentUser: action.payload }

    case "LOGOUT":
      return { ...state, currentUser: null }

    case "SET_BUGS":
      return { ...state, bugs: action.payload }

    case "ADD_BUG":
      return { ...state, bugs: [...state.bugs, action.payload] }

    case "UPDATE_BUG":
      return {
        ...state,
        bugs: state.bugs.map((bug) => (bug.id === action.payload.id ? action.payload : bug)),
      }

    case "DELETE_BUG":
      return { ...state, bugs: state.bugs.filter((bug) => bug.id !== action.payload) }

    case "SET_SELECTED_BUG":
      return { ...state, selectedBugId: action.payload }

    case "SET_FILTERS":
      return { ...state, filters: action.payload }

    case "SET_SEARCH_QUERY":
      return { ...state, searchQuery: action.payload }

    case "SET_SORT":
      return { ...state, sortBy: action.payload.sortBy, sortOrder: action.payload.sortOrder }

    case "ADD_COMMENT":
      return { ...state, comments: [...state.comments, action.payload] }

    case "ADD_TIME_ENTRY":
      return { ...state, timeEntries: [...state.timeEntries, action.payload] }

    case "UPDATE_APPROVAL":
      return {
        ...state,
        approvals: state.approvals.map((approval) => (approval.id === action.payload.id ? action.payload : approval)),
      }

    case "SET_LOADING":
      return { ...state, isLoading: action.payload }

    case "SET_ERROR":
      return { ...state, error: action.payload }

    default:
      return state
  }
}

export function calculateDashboardStats(state: AppState): DashboardStats {
  const currentUserId = state.currentUser?.id
  const bugs = state.bugs

  return {
    totalBugs: bugs.length,
    openBugs: bugs.filter((b) => b.status === "open").length,
    resolvedBugs: bugs.filter((b) => b.status === "resolved").length,
    averageResolutionTime: 3.5, // days - mock value
    bugsAssignedToMe: bugs.filter((b) => b.assignedTo === currentUserId).length,
    pendingApprovals: state.approvals.filter((a) => a.status === "pending").length,
  }
}

export interface Task {
  id: string
  title: string
  description: string
  priority: "low" | "medium" | "high" | "critical"
  status: "open" | "in-progress" | "closed" | "pending-approval"
  assignee: string
  createdBy: string
  createdAt: Date
  dueDate: Date
  timeSpent: number
  estimatedTime: number
  tags: string[]
}

// Mock tasks for compatibility
const mockTasks: Task[] = mockBugs.map((bug) => ({
  id: bug.id,
  title: bug.title,
  description: bug.description,
  priority: bug.priority,
  status: bug.status as any,
  assignee: bug.assignedTo || "",
  createdBy: bug.createdBy,
  createdAt: bug.createdAt,
  dueDate: bug.dueDate || new Date(),
  timeSpent: 0,
  estimatedTime: 0,
  tags: bug.tags,
}))

// Task store hook for backward compatibility
export function useTaskStore() {
  const tasks = mockTasks

  const addTask = (task: Task) => {
    mockTasks.push(task)
  }

  const updateTask = (id: string, updates: Partial<Task>) => {
    const task = mockTasks.find((t) => t.id === id)
    if (task) {
      Object.assign(task, updates)
    }
  }

  const deleteTask = (id: string) => {
    const index = mockTasks.findIndex((t) => t.id === id)
    if (index > -1) {
      mockTasks.splice(index, 1)
    }
  }

  const addTimeToTask = (id: string, minutes: number) => {
    const task = mockTasks.find((t) => t.id === id)
    if (task) {
      task.timeSpent += minutes
    }
  }

  return {
    tasks,
    addTask,
    updateTask,
    deleteTask,
    addTimeToTask,
  }
}
