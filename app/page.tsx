"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useAuth } from "@/hooks/use-auth"
import { mockUsers } from "@/lib/mock-data"

export default function LoginPage() {
  const router = useRouter()
  const { login } = useAuth()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const mockCredentials = [
    { email: "dev@example.com", password: "dev123" },
    { email: "manager@example.com", password: "manager123" },
  ]

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    await new Promise((resolve) => setTimeout(resolve, 500))

    const credentials = mockCredentials.find((c) => c.email === email && c.password === password)

    if (credentials) {
      const user = mockUsers.find((u) => u.email === email)
      if (user) {
        login(user)
        localStorage.setItem("user", JSON.stringify(user))
        router.push("/dashboard")
      }
    } else {
      setError("Invalid email or password")
    }

    setIsLoading(false)
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4 sm:p-6 relative overflow-hidden"
      style={{
        backgroundImage:
          "url(https://hebbkx1anhila5yf.public.blob.vercel-storage.com/login-iRFynQaWruWFXK0Y7QCUCYrIpVuIkk.png)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm"></div>

      <div className="w-full max-w-md relative z-10">
        {/* Logo section */}
        <div className="mb-8 flex items-center gap-3 justify-center">
          <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-lg flex items-center justify-center border border-white/30 hover:bg-white/30 transition-all duration-300">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"
              />
            </svg>
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">TaskFlow</h1>
            <p className="text-cyan-200 text-sm">Professional Task Management</p>
          </div>
        </div>

        <Card className="border border-white/20 shadow-2xl bg-slate-900/80 backdrop-blur-xl">
          <CardHeader className="space-y-2 text-center pb-6">
            <CardTitle className="text-3xl font-bold text-white">Welcome Back</CardTitle>
            <CardDescription className="text-cyan-100 text-base">Sign in to your account to continue</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-white">Email Address</label>
                <Input
                  type="email"
                  placeholder="name@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-cyan-400 focus:ring-cyan-400 h-11 backdrop-blur-sm"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-white">Password</label>
                <Input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-cyan-400 focus:ring-cyan-400 h-11 backdrop-blur-sm"
                />
              </div>
              {error && (
                <p className="text-sm text-red-300 font-medium bg-red-500/20 p-3 rounded-lg border border-red-400/30">
                  {error}
                </p>
              )}
              <Button
                type="submit"
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-semibold py-2.5 rounded-lg transition-all duration-300 h-11 mt-2 shadow-lg hover:shadow-cyan-500/50"
              >
                {isLoading ? "Signing in..." : "Sign In"}
              </Button>
            </form>

            <div className="mt-6 p-4 bg-white/10 rounded-lg text-sm text-white space-y-3 border border-white/20 backdrop-blur-sm">
              <p className="font-semibold text-cyan-100">Demo Credentials:</p>
              <div className="space-y-2 text-xs">
                <div className="flex items-center gap-2">
                  <span className="text-cyan-300 font-semibold">Developer:</span>
                  <code className="bg-black/30 px-2 py-1 rounded text-cyan-100 font-mono">dev@example.com</code>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-cyan-300 font-semibold">Password:</span>
                  <code className="bg-black/30 px-2 py-1 rounded text-cyan-100 font-mono">dev123</code>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-cyan-300 font-semibold">Manager:</span>
                  <code className="bg-black/30 px-2 py-1 rounded text-cyan-100 font-mono">manager@example.com</code>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-cyan-300 font-semibold">Password:</span>
                  <code className="bg-black/30 px-2 py-1 rounded text-cyan-100 font-mono">manager123</code>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <p className="text-center text-xs text-white/70 mt-6">© 2025 TaskFlow. All rights reserved.</p>
      </div>
    </div>
  )
}
