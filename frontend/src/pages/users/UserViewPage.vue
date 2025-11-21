<template>
  <q-page class="user-view-page">
    <div class="page-header q-pa-lg bg-gradient">
      <div class="container">
        <q-btn
          flat
          icon="arrow_back"
          label="Voltar"
          text-color="white"
          @click="router.back()"
          class="q-mb-md"
        />
        <h1 class="text-h3 text-white text-weight-bold">
          Detalhes do Usuário
        </h1>
      </div>
    </div>

    <div class="container q-pa-lg">
      <div v-if="loading" class="text-center q-pa-xl">
        <q-spinner-dots color="primary" size="50px" />
        <div class="text-grey-7 q-mt-md">Carregando dados do usuário...</div>
      </div>

      <div v-else-if="user" class="row q-col-gutter-lg">
        <!-- User Info Card -->
        <div class="col-12 col-md-4">
          <q-card flat bordered class="user-card">
            <q-card-section class="text-center">
              <q-avatar size="120px" color="primary" text-color="white" class="q-mb-md">
                <div class="text-h2">{{ user.name.charAt(0).toUpperCase() }}</div>
              </q-avatar>
              
              <div class="text-h5 text-weight-bold q-mb-xs">
                {{ user.name }}
              </div>
              
              <div class="text-subtitle2 text-grey-7 q-mb-md">
                {{ user.email }}
              </div>
              
              <q-badge
                :color="user.role === 'admin' ? 'orange' : 'blue'"
                :label="user.role === 'admin' ? 'Administrador' : 'Usuário'"
                class="q-px-lg q-py-sm"
                style="font-size: 14px;"
              />
            </q-card-section>

            <q-separator />

            <q-card-section v-if="authStore.isAdmin">
              <div class="row q-col-gutter-sm">
                <div class="col-12">
                  <q-btn
                    color="warning"
                    icon="edit"
                    label="Editar Usuário"
                    @click="router.push({ name: 'users-edit', params: { id: user.id } })"
                    class="full-width action-btn"
                    unelevated
                  />
                </div>
                <div class="col-12" v-if="user.id !== authStore.user?.id">
                  <q-btn
                    color="negative"
                    icon="delete"
                    label="Excluir Usuário"
                    @click="handleDelete"
                    class="full-width action-btn"
                    outline
                  />
                </div>
              </div>
            </q-card-section>
          </q-card>
        </div>

        <!-- Details Card -->
        <div class="col-12 col-md-8">
          <q-card flat bordered class="details-card">
            <q-card-section>
              <div class="text-h5 text-weight-bold text-primary q-mb-lg">
                <q-icon name="info" size="28px" class="q-mr-sm" />
                Informações Detalhadas
              </div>

              <q-list>
                <q-item>
                  <q-item-section avatar>
                    <q-icon name="badge" color="primary" size="32px" />
                  </q-item-section>
                  <q-item-section>
                    <q-item-label class="text-grey-7 text-caption">ID</q-item-label>
                    <q-item-label class="text-h6">{{ user.id }}</q-item-label>
                  </q-item-section>
                </q-item>

                <q-separator spaced />

                <q-item>
                  <q-item-section avatar>
                    <q-icon name="person" color="primary" size="32px" />
                  </q-item-section>
                  <q-item-section>
                    <q-item-label class="text-grey-7 text-caption">Nome Completo</q-item-label>
                    <q-item-label class="text-h6">{{ user.name }}</q-item-label>
                  </q-item-section>
                </q-item>

                <q-separator spaced />

                <q-item>
                  <q-item-section avatar>
                    <q-icon name="email" color="primary" size="32px" />
                  </q-item-section>
                  <q-item-section>
                    <q-item-label class="text-grey-7 text-caption">E-mail</q-item-label>
                    <q-item-label class="text-h6">{{ user.email }}</q-item-label>
                  </q-item-section>
                </q-item>

                <q-separator spaced />

                <q-item>
                  <q-item-section avatar>
                    <q-icon name="admin_panel_settings" color="primary" size="32px" />
                  </q-item-section>
                  <q-item-section>
                    <q-item-label class="text-grey-7 text-caption">Função</q-item-label>
                    <q-item-label class="text-h6">
                      <q-badge
                        :color="user.role === 'admin' ? 'orange' : 'blue'"
                        :label="user.role === 'admin' ? 'Administrador' : 'Usuário'"
                      />
                    </q-item-label>
                  </q-item-section>
                </q-item>

                <q-separator spaced />

                <q-item>
                  <q-item-section avatar>
                    <q-icon name="event" color="primary" size="32px" />
                  </q-item-section>
                  <q-item-section>
                    <q-item-label class="text-grey-7 text-caption">Data de Criação</q-item-label>
                    <q-item-label class="text-h6">{{ formatDate(user.created_at) }}</q-item-label>
                  </q-item-section>
                </q-item>

                <q-separator spaced />

                <q-item>
                  <q-item-section avatar>
                    <q-icon name="update" color="primary" size="32px" />
                  </q-item-section>
                  <q-item-section>
                    <q-item-label class="text-grey-7 text-caption">Última Atualização</q-item-label>
                    <q-item-label class="text-h6">{{ formatDate(user.updated_at) }}</q-item-label>
                  </q-item-section>
                </q-item>
              </q-list>
            </q-card-section>
          </q-card>
        </div>
      </div>

      <div v-else class="text-center q-pa-xl">
        <q-icon name="error" size="64px" color="negative" class="q-mb-md" />
        <div class="text-h6 text-grey-7">Usuário não encontrado</div>
      </div>
    </div>
  </q-page>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '../../stores/auth'
import { useUsersStore } from '../../stores/users'
import { Dialog } from 'quasar'
import type { User } from '../../types'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()
const usersStore = useUsersStore()

const loading = ref(true)
const user = ref<User | null>(null)
const userId = parseInt(route.params.id as string)

function formatDate(dateString: string): string {
  const date = new Date(dateString)
  return date.toLocaleString('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

async function loadUser() {
  try {
    loading.value = true
    user.value = await usersStore.fetchUser(userId)
  } catch (error) {
    console.error('Error loading user:', error)
  } finally {
    loading.value = false
  }
}

function handleDelete() {
  if (!user.value) return

  Dialog.create({
    title: 'Confirmar Exclusão',
    message: `Tem certeza que deseja excluir o usuário "${user.value.name}"? Esta ação não pode ser desfeita.`,
    cancel: {
      label: 'Cancelar',
      flat: true,
      color: 'grey'
    },
    ok: {
      label: 'Excluir',
      color: 'negative',
      flat: true
    },
    persistent: true
  }).onOk(async () => {
    if (user.value) {
      try {
        await usersStore.deleteUser(user.value.id)
        router.push({ name: 'users' })
      } catch (error) {
        console.error('Error deleting user:', error)
      }
    }
  })
}

onMounted(() => {
  loadUser()
})
</script>

<style scoped>
.user-view-page {
  background-color: #f5f5f5;
  min-height: 100vh;
}

.bg-gradient {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 0 0 24px 24px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
}

.container {
  max-width: 1200px;
  margin: 0 auto;
}

.user-card,
.details-card {
  border-radius: 16px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  height: 100%;
}

.action-btn {
  border-radius: 8px;
  font-weight: 600;
}

:deep(.q-item) {
  padding: 16px;
  border-radius: 8px;
  transition: background-color 0.2s ease;
}

:deep(.q-item:hover) {
  background-color: rgba(102, 126, 234, 0.05);
}
</style>

