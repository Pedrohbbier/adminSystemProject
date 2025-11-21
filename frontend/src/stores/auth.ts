import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { authService } from '../services/authService'
import type { User, LoginRequest } from '../types'
import router from '../router'
import { Notify } from 'quasar'

const TOKEN_KEY = 'auth_token'
const USER_KEY = 'auth_user'

export const useAuthStore = defineStore('auth', () => {
  const token = ref<string | null>(null)
  const user = ref<User | null>(null)
  const loading = ref(false)

  const isAuthenticated = computed(() => !!token.value && !!user.value)
  const isAdmin = computed(() => user.value?.role === 'admin')

  function initializeAuth() {
    const savedToken = localStorage.getItem(TOKEN_KEY)
    const savedUser = localStorage.getItem(USER_KEY)

    if (savedToken && savedUser) {
      token.value = savedToken
      try {
        user.value = JSON.parse(savedUser)
      } catch (e) {
        console.error('Error parsing saved user:', e)
        clearAuth()
      }
    }
  }

  function setAuth(authToken: string, authUser: User) {
    token.value = authToken
    user.value = authUser
    localStorage.setItem(TOKEN_KEY, authToken)
    localStorage.setItem(USER_KEY, JSON.stringify(authUser))
  }

  function clearAuth() {
    token.value = null
    user.value = null
    localStorage.removeItem(TOKEN_KEY)
    localStorage.removeItem(USER_KEY)
  }

  async function login(credentials: LoginRequest) {
    try {
      loading.value = true
      const response = await authService.login(credentials)
      setAuth(response.access_token, response.user)
      
      Notify.create({
        type: 'positive',
        message: `Bem-vindo(a), ${response.user.name}!`
      })
      
      router.push({ name: 'dashboard' })
    } catch (error: any) {
      console.error('Login error:', error)
      throw error
    } finally {
      loading.value = false
    }
  }

  async function logout() {
    try {
      loading.value = true
      await authService.logout()
    } catch (error) {
      console.error('Logout error:', error)
    } finally {
      clearAuth()
      loading.value = false
      router.push({ name: 'login' })
      
      Notify.create({
        type: 'info',
        message: 'Você foi desconectado.'
      })
    }
  }

  async function refreshUser() {
    try {
      const updatedUser = await authService.me()
      user.value = updatedUser
      localStorage.setItem(USER_KEY, JSON.stringify(updatedUser))
    } catch (error) {
      console.error('Error refreshing user:', error)
      logout()
    }
  }

  return {
    token,
    user,
    loading,
    isAuthenticated,
    isAdmin,
    initializeAuth,
    login,
    logout,
    refreshUser
  }
})

