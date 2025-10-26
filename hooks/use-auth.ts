"use client"

import { useAppContext } from "@/lib/context"
import type { User } from "@/lib/types"

export function useAuth() {
  const { state, dispatch } = useAppContext()

  const login = (user: User) => {
    dispatch({ type: "SET_CURRENT_USER", payload: user })
  }

  const logout = () => {
    dispatch({ type: "LOGOUT" })
  }

  return {
    currentUser: state.currentUser,
    users: state.users,
    login,
    logout,
    isAuthenticated: !!state.currentUser,
  }
}
