<template>
  <q-page class="dashboard-page">
    <div class="page-header q-pa-lg bg-gradient">
      <div class="container">
        <h1 class="text-h3 text-white text-weight-bold q-mb-sm">
          Dashboard
        </h1>
        <p class="text-subtitle1 text-white opacity-90">
          Bem-vindo(a), {{ authStore.user?.name }}!
        </p>
      </div>
    </div>

    <div class="container q-pa-lg">
      <!-- Stats Cards -->
      <div class="row q-col-gutter-lg q-mb-lg">
        <div class="col-12 col-md-4">
          <q-card class="stat-card stat-card-primary">
            <q-card-section>
              <div class="row items-center">
                <div class="col">
                  <div class="text-overline text-white">Total de Usuários</div>
                  <div class="text-h3 text-white text-weight-bold">
                    {{ stats.totalUsers }}
                  </div>
                </div>
                <div class="col-auto">
                  <q-icon name="people" size="64px" class="text-white opacity-30" />
                </div>
              </div>
            </q-card-section>
          </q-card>
        </div>

        <div class="col-12 col-md-4">
          <q-card class="stat-card stat-card-secondary">
            <q-card-section>
              <div class="row items-center">
                <div class="col">
                  <div class="text-overline text-white">Administradores</div>
                  <div class="text-h3 text-white text-weight-bold">
                    {{ stats.totalAdmins }}
                  </div>
                </div>
                <div class="col-auto">
                  <q-icon name="admin_panel_settings" size="64px" class="text-white opacity-30" />
                </div>
              </div>
            </q-card-section>
          </q-card>
        </div>

        <div class="col-12 col-md-4">
          <q-card class="stat-card stat-card-accent">
            <q-card-section>
              <div class="row items-center">
                <div class="col">
                  <div class="text-overline text-white">Usuários Comuns</div>
                  <div class="text-h3 text-white text-weight-bold">
                    {{ stats.totalRegularUsers }}
                  </div>
                </div>
                <div class="col-auto">
                  <q-icon name="person" size="64px" class="text-white opacity-30" />
                </div>
              </div>
            </q-card-section>
          </q-card>
        </div>
      </div>

      <!-- Quick Actions -->
      <div class="row q-col-gutter-lg q-mb-lg">
        <div class="col-12">
          <q-card flat bordered class="quick-actions-card">
            <q-card-section>
              <div class="text-h5 text-weight-bold q-mb-md text-primary">
                <q-icon name="bolt" size="28px" class="q-mr-sm" />
                Ações Rápidas
              </div>
              <div class="row q-col-gutter-md">
                <div class="col-12 col-sm-6 col-md-3">
                  <q-btn
                    @click="router.push({ name: 'users' })"
                    class="full-width action-btn"
                    size="lg"
                    color="primary"
                    icon="people"
                    label="Ver Usuários"
                    unelevated
                  />
                </div>
                <div class="col-12 col-sm-6 col-md-3" v-if="authStore.isAdmin">
                  <q-btn
                    @click="router.push({ name: 'users-create' })"
                    class="full-width action-btn"
                    size="lg"
                    color="positive"
                    icon="person_add"
                    label="Novo Usuário"
                    unelevated
                  />
                </div>
              </div>
            </q-card-section>
          </q-card>
        </div>
      </div>

      <!-- Recent Users -->
      <div class="row q-col-gutter-lg">
        <div class="col-12">
          <q-card flat bordered class="recent-users-card">
            <q-card-section>
              <div class="text-h5 text-weight-bold q-mb-md text-primary">
                <q-icon name="schedule" size="28px" class="q-mr-sm" />
                Usuários Recentes
              </div>

              <q-list separator v-if="!usersStore.loading && recentUsers.length > 0">
                <q-item
                  v-for="user in recentUsers"
                  :key="user.id"
                  clickable
                  @click="router.push({ name: 'users-view', params: { id: user.id } })"
                  class="user-item"
                >
                  <q-item-section avatar>
                    <q-avatar color="primary" text-color="white">
                      {{ user.name.charAt(0).toUpperCase() }}
                    </q-avatar>
                  </q-item-section>

                  <q-item-section>
                    <q-item-label class="text-weight-medium">{{ user.name }}</q-item-label>
                    <q-item-label caption>{{ user.email }}</q-item-label>
                  </q-item-section>

                  <q-item-section side>
                    <q-badge
                      :color="user.role === 'admin' ? 'orange' : 'blue'"
                      :label="user.role === 'admin' ? 'Admin' : 'Usuário'"
                    />
                  </q-item-section>

                  <q-item-section side>
                    <q-item-label caption>
                      {{ formatDate(user.created_at) }}
                    </q-item-label>
                  </q-item-section>
                </q-item>
              </q-list>

              <div v-else-if="usersStore.loading" class="text-center q-pa-lg">
                <q-spinner-dots color="primary" size="50px" />
              </div>

              <div v-else class="text-center q-pa-lg text-grey-6">
                <q-icon name="inbox" size="64px" class="q-mb-md" />
                <div>Nenhum usuário encontrado</div>
              </div>

              <!-- Pagination -->
              <div v-if="pagination.rowsNumber > pagination.rowsPerPage" class="q-pa-md flex flex-center">
                <q-pagination
                  v-model="pagination.page"
                  :max="Math.ceil(pagination.rowsNumber / pagination.rowsPerPage)"
                  :max-pages="6"
                  direction-links
                  boundary-links
                  @update:model-value="onPageChange"
                  color="primary"
                />
              </div>
            </q-card-section>
          </q-card>
        </div>
      </div>
    </div>
  </q-page>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { useUsersStore } from '../stores/users'
import type { UserStats } from '../types'

const router = useRouter()
const authStore = useAuthStore()
const usersStore = useUsersStore()

const statsData = ref<UserStats>({
  total_users: 0,
  total_admins: 0,
  total_regular_users: 0
})

const pagination = ref({
  page: 1,
  rowsPerPage: 5,
  rowsNumber: 0
})

const stats = computed(() => ({
  totalUsers: statsData.value.total_users,
  totalAdmins: statsData.value.total_admins,
  totalRegularUsers: statsData.value.total_regular_users
}))

const recentUsers = computed(() => {
  return [...usersStore.users]
})

function formatDate(dateString: string): string {
  const date = new Date(dateString)
  const now = new Date()
  const diffTime = Math.abs(now.getTime() - date.getTime())
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

  if (diffDays === 0) return 'Hoje'
  if (diffDays === 1) return 'Ontem'
  if (diffDays < 7) return `${diffDays} dias atrás`
  
  return date.toLocaleDateString('pt-BR', { 
    day: '2-digit', 
    month: '2-digit', 
    year: 'numeric' 
  })
}

async function loadStats() {
  statsData.value = await usersStore.getStats()
}

async function loadRecentUsers() {
  await usersStore.fetchUsers(pagination.value.page, pagination.value.rowsPerPage)
  pagination.value = usersStore.pagination
}

async function onPageChange(page: number) {
  pagination.value.page = page
  await loadRecentUsers()
}

onMounted(async () => {
  await Promise.all([
    loadStats(),
    loadRecentUsers()
  ])
})
</script>

<style scoped>
.dashboard-page {
  background-color: #f5f5f5;
  min-height: 100vh;
}

.bg-gradient {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 0 0 24px 24px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
}

.container {
  max-width: 1400px;
  margin: 0 auto;
}

.stat-card {
  border-radius: 16px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.stat-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.15);
}

.stat-card-primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.stat-card-secondary {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
}

.stat-card-accent {
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
}

.opacity-90 {
  opacity: 0.9;
}

.opacity-30 {
  opacity: 0.3;
}

.quick-actions-card,
.recent-users-card {
  border-radius: 16px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
}

.action-btn {
  border-radius: 12px;
  height: 60px;
  font-weight: 600;
  transition: transform 0.2s ease;
}

.action-btn:hover {
  transform: scale(1.02);
}

.user-item {
  border-radius: 12px;
  margin: 8px 0;
  transition: background-color 0.2s ease;
}

.user-item:hover {
  background-color: rgba(102, 126, 234, 0.05);
}
</style>

