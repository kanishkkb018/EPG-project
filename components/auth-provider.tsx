"use client"

import { createContext, useContext, useState, useEffect } from "react"
import { useRouter } from "next/navigation"

type User = {
  id: string
  name: string
  email: string
  image?: string
}

type AuthContextType = {
  user: User | null
  loading: boolean
  signIn: (email: string, password: string) => Promise<void>
  signInWithGoogle: () => Promise<void>
  signUp: (name: string, email: string, password: string) => Promise<void>
  signOut: () => void
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  signIn: async () => {},
  signInWithGoogle: async () => {},
  signUp: async () => {},
  signOut: () => {},
})

export const useAuth = () => useContext(AuthContext)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    // Check if user is stored in localStorage
    const storedUser = localStorage.getItem('user')
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
    setLoading(false)
  }, [])

  const signIn = async (email: string, password: string) => {
    try {
      // This is a mock implementation
      // In a real app, you would call an API endpoint
      const mockUser = {
        id: '1',
        name: email.split('@')[0],
        email,
        image: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`
      }
      
      setUser(mockUser)
      localStorage.setItem('user', JSON.stringify(mockUser))
      return Promise.resolve()
    } catch (error) {
      return Promise.reject(error)
    }
  }

  const signInWithGoogle = async () => {
    try {
      // This is a mock implementation
      // In a real app, you would use the Google OAuth flow
      const mockUser = {
        id: '2',
        name: 'Google User',
        email: 'user@gmail.com',
        image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=google'
      }
      
      setUser(mockUser)
      localStorage.setItem('user', JSON.stringify(mockUser))
      return Promise.resolve()
    } catch (error) {
      return Promise.reject(error)
    }
  }

  const signUp = async (name: string, email: string, password: string) => {
    try {
      // This is a mock implementation
      // In a real app, you would call an API endpoint
      const mockUser = {
        id: '3',
        name,
        email,
        image: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`
      }
      
      setUser(mockUser)
      localStorage.setItem('user', JSON.stringify(mockUser))
      return Promise.resolve()
    } catch (error) {
      return Promise.reject(error)
    }
  }

  const signOut = () => {
    setUser(null)
    localStorage.removeItem('user')
    router.push('/')
  }

  return (
    <AuthContext.Provider value={{ user, loading, signIn, signInWithGoogle, signUp, signOut }}>
      {children}
    </AuthContext.Provider>
  )
}