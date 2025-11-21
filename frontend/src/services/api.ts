import axios, { type AxiosInstance, type InternalAxiosRequestConfig } from 'axios'
import { useAuthStore } from '../stores/auth'
import { Notify } from 'quasar'
import type { ApiError } from '../types'

const api: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000/api',
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  }
})

// Request interceptor to add auth token
api.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const authStore = useAuthStore()
    if (authStore.token && config.headers) {
      config.headers.Authorization = `Bearer ${authStore.token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const apiError = error.response?.data as ApiError
    const requestUrl = error.config?.url || ''
    
    // Check if the 401 error is from login or logout endpoints
    const isAuthEndpoint = requestUrl.includes('/auth/login') || requestUrl.includes('/auth/logout')
    
    if (error.response?.status === 401) {
      // Only trigger automatic logout if the 401 is NOT from login/logout endpoints
      if (!isAuthEndpoint) {
        const authStore = useAuthStore()
        authStore.logout()
        Notify.create({
          type: 'negative',
          message: 'Sessão expirada. Faça login novamente.'
        })
      } else if (apiError?.message) {
        // For login/logout endpoints, just show the error message
        Notify.create({
          type: 'negative',
          message: apiError.message
        })
      }
    } else if (error.response?.status === 403) {
      Notify.create({
        type: 'negative',
        message: 'Você não tem permissão para realizar esta ação.'
      })
    } else if (error.response?.status >= 500) {
      Notify.create({
        type: 'negative',
        message: 'Erro no servidor. Tente novamente mais tarde.'
      })
    } else if (apiError?.message) {
      Notify.create({
        type: 'negative',
        message: apiError.message
      })
    }
    
    return Promise.reject(error)
  }
)

export default api

