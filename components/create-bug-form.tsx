"use client"

import type React from "react"

import { useState } from "react"
import { useBugs } from "@/hooks/use-bugs"
import { useAppContext } from "@/lib/context"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { X } from "lucide-react"

interface CreateBugFormProps {
  onClose?: () => void
  onBugCreated?: () => void
}

const priorities = ["low", "medium", "high", "critical"]

export function CreateBugForm({ onClose, onBugCreated }: CreateBugFormProps) {
  const { addBug } = useBugs()
  const { state } = useAppContext()
  const [isOpen, setIsOpen] = useState(false)
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    priority: "medium" as const,
    assignedTo: "",
    tags: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 300))

    addBug({
      title: formData.title,
      description: formData.description,
      priority: formData.priority,
      status: "open",
      createdBy: state.currentUser?.id || "user-1",
      assignedTo: formData.assignedTo || undefined,
      tags: formData.tags
        .split(",")
        .map((t) => t.trim())
        .filter((t) => t),
      attachments: [],
    })

    setFormData({
      title: "",
      description: "",
      priority: "medium",
      assignedTo: "",
      tags: "",
    })
    setIsSubmitting(false)
    setIsOpen(false)
    onBugCreated?.()
  }

  if (!isOpen) {
    return (
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white">Create New Bug</CardTitle>
        </CardHeader>
        <CardContent>
          <Button onClick={() => setIsOpen(true)} className="w-full bg-green-600 hover:bg-green-700 text-white">
            + New Bug Report
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="bg-slate-800 border-slate-700">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-white">Create New Bug</CardTitle>
        <Button onClick={() => setIsOpen(false)} variant="ghost" size="sm" className="text-slate-400 hover:text-white">
          <X className="w-4 h-4" />
        </Button>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Title */}
          <div>
            <label className="text-sm font-medium text-slate-300 block mb-2">Title *</label>
            <Input
              type="text"
              placeholder="Brief description of the bug"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-500"
              required
            />
          </div>

          {/* Description */}
          <div>
            <label className="text-sm font-medium text-slate-300 block mb-2">Description *</label>
            <Textarea
              placeholder="Detailed description of the bug, steps to reproduce, expected vs actual behavior"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-500 min-h-[100px]"
              required
            />
          </div>

          {/* Priority */}
          <div>
            <label className="text-sm font-medium text-slate-300 block mb-2">Priority</label>
            <select
              value={formData.priority}
              onChange={(e) => setFormData({ ...formData, priority: e.target.value as any })}
              className="w-full bg-slate-700 border border-slate-600 text-white rounded px-3 py-2"
            >
              {priorities.map((p) => (
                <option key={p} value={p}>
                  {p.charAt(0).toUpperCase() + p.slice(1)}
                </option>
              ))}
            </select>
          </div>

          {/* Assign To */}
          <div>
            <label className="text-sm font-medium text-slate-300 block mb-2">Assign To</label>
            <select
              value={formData.assignedTo}
              onChange={(e) => setFormData({ ...formData, assignedTo: e.target.value })}
              className="w-full bg-slate-700 border border-slate-600 text-white rounded px-3 py-2"
            >
              <option value="">Unassigned</option>
              {state.users.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.name}
                </option>
              ))}
            </select>
          </div>

          {/* Tags */}
          <div>
            <label className="text-sm font-medium text-slate-300 block mb-2">Tags (comma-separated)</label>
            <Input
              type="text"
              placeholder="e.g. ui, mobile, critical"
              value={formData.tags}
              onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
              className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-500"
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-2 pt-4">
            <Button
              type="submit"
              disabled={isSubmitting || !formData.title || !formData.description}
              className="flex-1 bg-green-600 hover:bg-green-700 text-white disabled:opacity-50"
            >
              {isSubmitting ? "Creating..." : "Create Bug"}
            </Button>
            <Button
              type="button"
              onClick={() => setIsOpen(false)}
              variant="outline"
              className="flex-1 text-slate-300 bg-transparent"
            >
              Cancel
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
