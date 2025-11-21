export type UserRole = 'admin' | 'user'

export interface User {
  id: number
  name: string
  email: string
  role: UserRole
  created_at: string
  updated_at: string
}

export interface LoginRequest {
  email: string
  password: string
}

export interface LoginResponse {
  access_token: string
  token_type: string
  expires_in: number
  user: User
}

export interface CreateUserRequest {
  name: string
  email: string
  password: string
  password_confirmation: string
  role: UserRole
}

export interface UpdateUserRequest {
  name?: string
  email?: string
  password?: string
  password_confirmation?: string
  role?: UserRole
}

export interface ApiResponse<T = any> {
  data: T
  message?: string
}

export interface PaginatedResponse<T> {
  data: T[]
  current_page: number
  last_page: number
  per_page: number
  total: number
}

export interface ApiError {
  message: string
  errors?: Record<string, string[]>
}

export interface UserStats {
  total_users: number
  total_admins: number
  total_regular_users: number
}

