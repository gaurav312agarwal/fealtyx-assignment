"use client"

import { createContext, useContext, useReducer, type ReactNode } from "react"
import { type AppState, type AppAction, appReducer, initialState } from "./store"

interface AppContextType {
  state: AppState
  dispatch: (action: AppAction) => void
}

export const AppContext = createContext<AppContextType | undefined>(undefined)

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  return <AppContext.Provider value={{ state, dispatch }}>{children}</AppContext.Provider>
}

export function useAppContext() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error("useAppContext must be used within AppProvider")
  }
  return context
}
