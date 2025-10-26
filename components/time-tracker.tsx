"use client"

import { useState } from "react"
import { useAppContext } from "@/lib/context"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Clock, Plus } from "lucide-react"

interface TimeTrackerProps {
  bugId: string
}

export function TimeTracker({ bugId }: TimeTrackerProps) {
  const { state, dispatch } = useAppContext()
  const [duration, setDuration] = useState("")
  const [description, setDescription] = useState("")
  const [isAdding, setIsAdding] = useState(false)

  const bugTimeEntries = state.timeEntries.filter((t) => t.bugId === bugId)
  const totalMinutes = bugTimeEntries.reduce((sum, t) => sum + t.duration, 0)
  const hours = Math.floor(totalMinutes / 60)
  const minutes = totalMinutes % 60

  const handleAddTimeEntry = () => {
    if (!duration || !description) return

    const newEntry = {
      id: `time-${Date.now()}`,
      bugId,
      userId: state.currentUser?.id || "",
      duration: Number.parseInt(duration),
      description,
      date: new Date(),
      createdAt: new Date(),
    }

    dispatch({ type: "ADD_TIME_ENTRY", payload: newEntry })
    setDuration("")
    setDescription("")
    setIsAdding(false)
  }

  const handleDeleteTimeEntry = (entryId: string) => {
    // Note: We'd need to add a DELETE_TIME_ENTRY action to the reducer
    // For now, this is a placeholder
  }

  return (
    <Card className="bg-slate-800 border-slate-700">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-white flex items-center gap-2">
            <Clock className="w-5 h-5" />
            Time Tracking
          </CardTitle>
          <div className="text-right">
            <p className="text-2xl font-bold text-blue-400">
              {hours}h {minutes}m
            </p>
            <p className="text-xs text-slate-400">Total time</p>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Time Entries List */}
        <div className="space-y-2 max-h-[300px] overflow-y-auto">
          {bugTimeEntries.length === 0 ? (
            <p className="text-slate-400 text-sm text-center py-4">No time entries yet</p>
          ) : (
            bugTimeEntries.map((entry) => {
              const entryUser = state.users.find((u) => u.id === entry.userId)
              return (
                <div key={entry.id} className="bg-slate-700 p-3 rounded-lg">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1">
                      <p className="text-sm font-medium text-white">{entry.description}</p>
                      <p className="text-xs text-slate-400 mt-1">
                        {entry.duration} min • {entryUser?.name} • {new Date(entry.date).toLocaleDateString()}
                      </p>
                    </div>
                    <span className="text-sm font-medium text-blue-400 whitespace-nowrap">
                      {Math.floor(entry.duration / 60)}h {entry.duration % 60}m
                    </span>
                  </div>
                </div>
              )
            })
          )}
        </div>

        {/* Add Time Entry Form */}
        {isAdding ? (
          <div className="space-y-3 bg-slate-700 p-4 rounded-lg">
            <div>
              <label className="text-sm font-medium text-slate-300 block mb-1">Duration (minutes)</label>
              <Input
                type="number"
                placeholder="30"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className="bg-slate-600 border-slate-500 text-white placeholder:text-slate-400"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-300 block mb-1">Description</label>
              <Input
                placeholder="What did you work on?"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="bg-slate-600 border-slate-500 text-white placeholder:text-slate-400"
              />
            </div>
            <div className="flex gap-2">
              <Button onClick={handleAddTimeEntry} className="flex-1 bg-blue-600 hover:bg-blue-700">
                Save
              </Button>
              <Button
                onClick={() => setIsAdding(false)}
                variant="outline"
                className="flex-1 text-slate-300 bg-transparent"
              >
                Cancel
              </Button>
            </div>
          </div>
        ) : (
          <Button onClick={() => setIsAdding(true)} className="w-full bg-blue-600 hover:bg-blue-700">
            <Plus className="w-4 h-4 mr-2" />
            Add Time Entry
          </Button>
        )}
      </CardContent>
    </Card>
  )
}
