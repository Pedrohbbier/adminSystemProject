import api from './api'
import type { User, CreateUserRequest, UpdateUserRequest, PaginatedResponse, UserStats } from '../types'

export const userService = {
  async getUsers(page = 1, perPage = 10): Promise<PaginatedResponse<User>> {
    const response = await api.get<PaginatedResponse<User>>('/users', {
      params: { page, per_page: perPage }
    })
    return response.data
  },

  async getAllUsers(): Promise<User[]> {
    const response = await api.get<User[]>('/users?all=true')
    return response.data
  },

  async getUser(id: number): Promise<User> {
    const response = await api.get<{ data: User }>(`/users/${id}`)
    return response.data.data
  },

  async createUser(user: CreateUserRequest): Promise<User> {
    const response = await api.post<{ data: User }>('/users', user)
    return response.data.data
  },

  async updateUser(id: number, user: UpdateUserRequest): Promise<User> {
    const response = await api.put<{ data: User }>(`/users/${id}`, user)
    return response.data.data
  },

  async deleteUser(id: number): Promise<void> {
    await api.delete(`/users/${id}`)
  },

  async getStats(): Promise<UserStats> {
    const response = await api.get<UserStats>('/users/stats')
    return response.data
  }
}

