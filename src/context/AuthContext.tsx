import { createContext, useContext, useState, type ReactNode } from 'react'
import type { UserRole } from '../types'

interface AuthContextType {
  role: UserRole | null
  setRole: (role: UserRole | null) => void
  userId: string | null
  setUserId: (id: string | null) => void
  userName: string
  setUserName: (name: string) => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<UserRole | null>(null)
  const [userId, setUserId] = useState<string | null>(null)
  const [userName, setUserName] = useState('کاربر دمو')

  return (
    <AuthContext.Provider value={{ role, setRole, userId, setUserId, userName, setUserName }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (ctx === undefined) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
