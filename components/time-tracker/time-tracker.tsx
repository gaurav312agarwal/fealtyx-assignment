"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useTaskStore } from "@/lib/store"

export default function TimeTracker() {
  const [isTracking, setIsTracking] = useState(false)
  const [elapsedTime, setElapsedTime] = useState(0)
  const [selectedTaskId, setSelectedTaskId] = useState<string>("")
  const { tasks, addTimeToTask } = useTaskStore()

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isTracking) {
      interval = setInterval(() => {
        setElapsedTime((prev) => prev + 1)
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [isTracking])

  const handleStop = () => {
    if (selectedTaskId && elapsedTime > 0) {
      const minutes = Math.floor(elapsedTime / 60)
      addTimeToTask(selectedTaskId, minutes)
    }
    setIsTracking(false)
    setElapsedTime(0)
    setSelectedTaskId("")
  }

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60
    return `${hours.toString().padStart(2, "0")}:${minutes.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }

  return (
    <Card className="bg-slate-800 border-slate-700">
      <CardHeader>
        <CardTitle className="text-white">Time Tracker</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="text-center">
          <div className="text-4xl font-bold text-blue-400 font-mono mb-4">{formatTime(elapsedTime)}</div>
        </div>

        {!isTracking ? (
          <>
            <select
              value={selectedTaskId}
              onChange={(e) => setSelectedTaskId(e.target.value)}
              className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded text-slate-300 text-sm"
            >
              <option value="">Select a task</option>
              {tasks
                .filter((t) => t.status === "in-progress")
                .map((task) => (
                  <option key={task.id} value={task.id}>
                    {task.title}
                  </option>
                ))}
            </select>
            <Button
              onClick={() => setIsTracking(true)}
              disabled={!selectedTaskId}
              className="w-full bg-green-600 hover:bg-green-700 text-white disabled:opacity-50"
            >
              Start Tracking
            </Button>
          </>
        ) : (
          <Button onClick={handleStop} className="w-full bg-red-600 hover:bg-red-700 text-white">
            Stop & Save
          </Button>
        )}
      </CardContent>
    </Card>
  )
}
