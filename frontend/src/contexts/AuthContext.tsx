import { createContext, useState, useEffect, ReactNode } from 'react'
import axios from 'axios'
import { AuthContextType, User } from './../types'

export const AuthContext = createContext<AuthContextType | undefined>(undefined)

interface Props {
  children: ReactNode
}

export const AuthProvider = ({ children }: Props) => {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [token, setToken] = useState<string | null>(null)

  // Load user from localStorage when app starts
  useEffect(() => {
    const storedToken = localStorage.getItem('token')
    if (storedToken) {
      setToken(storedToken)
      axios.get('http://localhost:5000/auth/me', {
        headers: { Authorization: `Bearer ${storedToken}` }
      })
        .then(res => setUser(res.data.user))
        .catch(() => localStorage.removeItem('token'))
        .finally(() => setLoading(false))
    } else {
      setLoading(false)
    }
  }, [])

  const login = async (username: string, password: string) => {
    const res = await axios.post('http://localhost:5000/auth/login', { username, password })
    localStorage.setItem('token', res.data.token)
    setToken(res.data.token)
    setUser(res.data.user)
  }

  const logout = () => {
    localStorage.removeItem('token')
    setToken(null)
    setUser(null)
  }

  const register = async (username: string, password: string) => {
    const res = await axios.post('http://localhost:5000/auth/register', { username, password })
    localStorage.setItem('token', res.data.token)
    setToken(res.data.token)
    setUser(res.data.user)
  }

  const isAuthenticated = !!token && !!user

  return (
    <AuthContext.Provider value={{ user, login, logout, loading, token, register, isAuthenticated }}>
      {children}
    </AuthContext.Provider>
  )
}
