import api from './api'
import { User } from './../types/index'

interface AuthResponse {
  user: User
  token: string
}

export const authService = {
  async register(username: string, password: string, confirmPassword: string): Promise<AuthResponse> {
    const response = await api.post<AuthResponse>('/auth/register', {
      username,
      password,
      confirmPassword
    })
    return response.data
  },

  async login(username: string, password: string): Promise<AuthResponse> {
    const response = await api.post<AuthResponse>('/auth/login', {
      username,
      password
    })
    return response.data
  },

  async getMe(): Promise<{ user: User }> {
    const response = await api.get<{ user: User }>('/auth/me')
    return response.data
  }
}