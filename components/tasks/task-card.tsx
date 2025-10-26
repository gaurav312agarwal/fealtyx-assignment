"use client"

import type { Task } from "@/lib/store"

interface TaskCardProps {
  task: Task
  onClick?: () => void
}

export default function TaskCard({ task, onClick }: TaskCardProps) {
  return (
    <div
      onClick={onClick}
      className="p-4 bg-slate-800 border border-slate-700 rounded-lg hover:border-slate-600 cursor-pointer transition"
    >
      <h3 className="text-white font-semibold">{task.title}</h3>
      <p className="text-slate-400 text-sm mt-1">{task.description}</p>
    </div>
  )
}
