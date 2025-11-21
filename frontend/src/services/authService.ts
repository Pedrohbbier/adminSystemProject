import api from './api'
import type { LoginRequest, LoginResponse, User } from '../types'

export const authService = {
  async login(credentials: LoginRequest): Promise<LoginResponse> {
    const response = await api.post<LoginResponse>('/auth/login', credentials)
    return response.data
  },

  async logout(): Promise<void> {
    await api.post('/auth/logout')
  },

  async me(): Promise<User> {
    const response = await api.get<{ data: User }>('/auth/me')
    return response.data.data
  },

  async refresh(): Promise<LoginResponse> {
    const response = await api.post<LoginResponse>('/auth/refresh')
    return response.data
  }
}

