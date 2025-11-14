/// <reference types="vite/client" />
import axios, { AxiosInstance } from 'axios'

const baseURL = (import.meta.env.VITE_API_URL as string) || 'http://localhost:5000';


let token: string | null = localStorage.getItem('token')

const api: AxiosInstance = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json'
  }
})

api.interceptors.request.use((config) => {
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export const setToken = (newToken: string | null) => {
  token = newToken
  if (newToken) {
    localStorage.setItem('token', newToken)
  } else {
    localStorage.removeItem('token')
  }
}

export default api