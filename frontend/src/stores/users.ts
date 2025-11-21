import { defineStore } from 'pinia'
import { ref } from 'vue'
import { userService } from '../services/userService'
import type { User, CreateUserRequest, UpdateUserRequest, PaginatedResponse, UserStats } from '../types'
import { Notify } from 'quasar'

export const useUsersStore = defineStore('users', () => {
  const users = ref<User[]>([])
  const currentUser = ref<User | null>(null)
  const loading = ref(false)
  const pagination = ref({
    page: 1,
    rowsPerPage: 10,
    rowsNumber: 0
  })

  async function fetchUsers(page = 1, perPage = 10) {
    try {
      loading.value = true
      const response: PaginatedResponse<User> = await userService.getUsers(page, perPage)
      users.value = Array.isArray(response.data) ? response.data : []
      pagination.value = {
        page: response.current_page,
        rowsPerPage: response.per_page,
        rowsNumber: response.total
      }
    } catch (error) {
      console.error('Error fetching users:', error)
      users.value = []
      throw error
    } finally {
      loading.value = false
    }
  }

  async function fetchAllUsers() {
    try {
      loading.value = true
      const result = await userService.getAllUsers()
      users.value = Array.isArray(result) ? result : []
    } catch (error) {
      console.error('Error fetching all users:', error)
      users.value = []
      throw error
    } finally {
      loading.value = false
    }
  }

  async function fetchUser(id: number) {
    try {
      loading.value = true
      currentUser.value = await userService.getUser(id)
      return currentUser.value
    } catch (error) {
      console.error('Error fetching user:', error)
      throw error
    } finally {
      loading.value = false
    }
  }

  async function createUser(user: CreateUserRequest) {
    try {
      loading.value = true
      const newUser = await userService.createUser(user)
      
      Notify.create({
        type: 'positive',
        message: 'Usuário criado com sucesso!'
      })
      
      return newUser
    } catch (error) {
      console.error('Error creating user:', error)
      throw error
    } finally {
      loading.value = false
    }
  }

  async function updateUser(id: number, user: UpdateUserRequest) {
    try {
      loading.value = true
      const updatedUser = await userService.updateUser(id, user)
      
      // Update in the list if present
      const index = users.value.findIndex(u => u.id === id)
      if (index !== -1) {
        users.value[index] = updatedUser
      }
      
      // Update current user if it's the same
      if (currentUser.value?.id === id) {
        currentUser.value = updatedUser
      }
      
      Notify.create({
        type: 'positive',
        message: 'Usuário atualizado com sucesso!'
      })
      
      return updatedUser
    } catch (error) {
      console.error('Error updating user:', error)
      throw error
    } finally {
      loading.value = false
    }
  }

  async function deleteUser(id: number) {
    try {
      loading.value = true
      await userService.deleteUser(id)
      
      // Remove from list
      users.value = users.value.filter(u => u.id !== id)
      
      Notify.create({
        type: 'positive',
        message: 'Usuário excluído com sucesso!'
      })
    } catch (error) {
      console.error('Error deleting user:', error)
      throw error
    } finally {
      loading.value = false
    }
  }

  async function getStats() {
    try {
      loading.value = true
      return await userService.getStats()
    } catch (error) {
      console.error('Error fetching stats:', error)
      throw error
    } finally {
      loading.value = false
    }
  }

  return {
    users,
    currentUser,
    loading,
    pagination,
    fetchUsers,
    fetchAllUsers,
    fetchUser,
    createUser,
    updateUser,
    deleteUser,
    getStats
  }
})

