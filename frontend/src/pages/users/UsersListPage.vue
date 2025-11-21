<template>
  <q-page class="users-page">
    <div class="page-header q-pa-lg bg-gradient">
      <div class="container">
        <h1 class="text-h3 text-white text-weight-bold">
          Gerenciamento de Usuários
        </h1>
      </div>
    </div>

    <div class="container q-pa-lg">
      <q-card flat bordered class="users-card">
        <q-card-section>
          <div class="row items-center q-mb-md">
            <div class="col">
              <div class="text-h5 text-weight-bold text-primary">
                <q-icon name="people" size="28px" class="q-mr-sm" />
                Usuários
              </div>
            </div>
            <div class="col-auto" v-if="authStore.isAdmin">
              <q-btn
                color="positive"
                icon="person_add"
                label="Novo Usuário"
                @click="router.push({ name: 'users-create' })"
                unelevated
                class="action-btn"
              />
            </div>
          </div>

          <q-table
            :rows="usersStore.users"
            :columns="columns"
            row-key="id"
            :loading="usersStore.loading"
            :pagination="pagination"
            @request="onRequest"
            :rows-per-page-options="[5, 10, 15, 25, 50]"
            class="users-table"
            flat
            bordered
          >
            <template v-slot:loading>
              <q-inner-loading showing color="primary" />
            </template>

            <template v-slot:body-cell-name="props">
              <q-td :props="props">
                <div class="flex items-center">
                  <q-avatar color="primary" text-color="white" size="40px" class="q-mr-md">
                    {{ props.row.name.charAt(0).toUpperCase() }}
                  </q-avatar>
                  <div>
                    <div class="text-weight-medium">{{ props.row.name }}</div>
                    <div class="text-caption text-grey-7">{{ props.row.email }}</div>
                  </div>
                </div>
              </q-td>
            </template>

            <template v-slot:body-cell-role="props">
              <q-td :props="props">
                <q-badge
                  :color="props.row.role === 'admin' ? 'orange' : 'blue'"
                  :label="props.row.role === 'admin' ? 'Administrador' : 'Usuário'"
                />
              </q-td>
            </template>

            <template v-slot:body-cell-created_at="props">
              <q-td :props="props">
                {{ formatDate(props.row.created_at) }}
              </q-td>
            </template>

            <template v-slot:body-cell-actions="props">
              <q-td :props="props">
                <div class="row q-gutter-sm no-wrap">
                  <q-btn
                    flat
                    round
                    dense
                    color="primary"
                    icon="visibility"
                    @click="viewUser(props.row.id)"
                  >
                    <q-tooltip>Visualizar</q-tooltip>
                  </q-btn>
                  <q-btn
                    v-if="authStore.isAdmin"
                    flat
                    round
                    dense
                    color="warning"
                    icon="edit"
                    @click="editUser(props.row.id)"
                  >
                    <q-tooltip>Editar</q-tooltip>
                  </q-btn>
                  <q-btn
                    v-if="authStore.isAdmin && props.row.id !== authStore.user?.id"
                    flat
                    round
                    dense
                    color="negative"
                    icon="delete"
                    @click="deleteUser(props.row)"
                  >
                    <q-tooltip>Excluir</q-tooltip>
                  </q-btn>
                </div>
              </q-td>
            </template>

            <template v-slot:no-data>
              <div class="full-width text-center q-pa-lg">
                <q-icon name="inbox" size="64px" color="grey-5" class="q-mb-md" />
                <div class="text-h6 text-grey-6">Nenhum usuário encontrado</div>
              </div>
            </template>
          </q-table>
        </q-card-section>
      </q-card>
    </div>
  </q-page>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../../stores/auth'
import { useUsersStore } from '../../stores/users'
import { Dialog } from 'quasar'
import type { User } from '../../types'
import type { QTableProps } from 'quasar'

const router = useRouter()
const authStore = useAuthStore()
const usersStore = useUsersStore()

const columns: QTableProps['columns'] = [
  {
    name: 'name',
    label: 'Usuário',
    align: 'left',
    field: 'name',
    sortable: true
  },
  {
    name: 'role',
    label: 'Função',
    align: 'center',
    field: 'role',
    sortable: true
  },
  {
    name: 'created_at',
    label: 'Data de Criação',
    align: 'center',
    field: 'created_at',
    sortable: true
  },
  {
    name: 'actions',
    label: 'Ações',
    align: 'center',
    field: 'actions'
  }
]

const pagination = ref({
  page: 1,
  rowsPerPage: 10,
  rowsNumber: 0
})

function formatDate(dateString: string): string {
  const date = new Date(dateString)
  return date.toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

function viewUser(id: number) {
  router.push({ name: 'users-view', params: { id } })
}

function editUser(id: number) {
  router.push({ name: 'users-edit', params: { id } })
}

function deleteUser(user: User) {
  Dialog.create({
    title: 'Confirmar Exclusão',
    message: `Tem certeza que deseja excluir o usuário "${user.name}"? Esta ação não pode ser desfeita.`,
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
    try {
      await usersStore.deleteUser(user.id)
      await loadUsers()
    } catch (error) {
      console.error('Error deleting user:', error)
    }
  })
}

async function onRequest(props: any) {
  const { page, rowsPerPage } = props.pagination
  await usersStore.fetchUsers(page, rowsPerPage)
  pagination.value = usersStore.pagination
}

async function loadUsers() {
  await usersStore.fetchUsers(pagination.value.page, pagination.value.rowsPerPage)
  pagination.value = usersStore.pagination
}

onMounted(async () => {
  await loadUsers()
})
</script>

<style scoped>
.users-page {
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

.users-card {
  border-radius: 16px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
}

.action-btn {
  border-radius: 8px;
  font-weight: 600;
}

.users-table {
  border-radius: 8px;
}

:deep(.q-table thead tr) {
  background-color: #f5f5f5;
}

:deep(.q-table tbody tr:hover) {
  background-color: rgba(102, 126, 234, 0.05);
}

:deep(.q-table th) {
  font-weight: 600;
  text-transform: uppercase;
  font-size: 12px;
  letter-spacing: 0.5px;
}
</style>

