import { useState, useEffect, useCallback } from 'react'
import { User, AuthContextType } from './../types/index'
import { authService } from '@services/auth'
import { setToken } from '@services/api'

export function useAuth(): AuthContextType & { loading: boolean } {
  const [user, setUser] = useState<User | null>(null)
  const [token, setTokenState] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const storedToken = localStorage.getItem('token')
    if (storedToken) {
      setToken(storedToken)
      setTokenState(storedToken)
      checkAuth()
    } else {
      setLoading(false)
    }
  }, [])

  const checkAuth = useCallback(async () => {
    try {
      const { user } = await authService.getMe()
      setUser(user)
    } catch {
      localStorage.removeItem('token')
      setToken(null)
      setTokenState(null)
    } finally {
      setLoading(false)
    }
  }, [])

  const login = useCallback(async (username: string, password: string) => {
    const { user, token: newToken } = await authService.login(username, password)
    setToken(newToken)
    setTokenState(newToken)
    setUser(user)
  }, [])

  const register = useCallback(
    async (username: string, password: string, confirmPassword: string) => {
      const { user, token: newToken } = await authService.register(username, password, confirmPassword)
      setToken(newToken)
      setTokenState(newToken)
      setUser(user)
    },
    []
  )

  const logout = useCallback(() => {
    setToken(null)
    setTokenState(null)
    setUser(null)
    localStorage.removeItem('token')
  }, [])

  return {
    user,
    token,
    isAuthenticated: !!user,
    loading,
    login,
    register,
    logout
  }
}