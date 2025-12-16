import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios'

// Central axios instance for the frontend to talk to the backend API.
// Uses Vite-style env var VITE_API_BASE_URL when available, otherwise defaults to '/api'.

const baseURL = (typeof import.meta !== 'undefined' && (import.meta as any).env?.VITE_API_BASE_URL) || '/api'

const api: AxiosInstance = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json'
  },
  timeout: 30_000
})

// Request interceptor: attach auth token if present
api.interceptors.request.use((config: AxiosRequestConfig) => {
  try {
    const token = localStorage.getItem('auth_token')
    if (token && config && config.headers) {
      ;(config.headers as any).Authorization = `Bearer ${token}`
    }
  } catch (e) {
    // ignore localStorage errors
  }
  return config
}, (error) => Promise.reject(error))

// Response interceptor: central place to handle common errors
api.interceptors.response.use((res: AxiosResponse) => res, (error) => {
  // If unauthorized, remove token and optionally redirect to login
  if (error?.response?.status === 401) {
    try { localStorage.removeItem('auth_token') } catch (e) {}
    // Optionally: window.location.href = '/login'
  }
  return Promise.reject(error)
})

export default api
