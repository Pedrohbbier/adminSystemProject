<template>
  <q-page class="user-create-page">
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
          Criar Novo Usuário
        </h1>
      </div>
    </div>

    <div class="container q-pa-lg">
      <q-card flat bordered class="form-card">
        <q-card-section>
          <div class="text-h5 text-weight-bold text-primary q-mb-md">
            <q-icon name="person_add" size="28px" class="q-mr-sm" />
            Informações do Usuário
          </div>

          <q-form @submit="handleSubmit" class="q-gutter-md">
            <div class="row q-col-gutter-md">
              <div class="col-12">
                <q-input
                  v-model="form.name"
                  label="Nome Completo *"
                  filled
                  lazy-rules
                  :rules="[
                    val => !!val || 'Nome é obrigatório',
                    val => val.length >= 3 || 'Nome deve ter pelo menos 3 caracteres'
                  ]"
                >
                  <template v-slot:prepend>
                    <q-icon name="person" />
                  </template>
                </q-input>
              </div>

              <div class="col-12 col-md-6">
                <q-input
                  v-model="form.email"
                  type="email"
                  label="E-mail *"
                  filled
                  lazy-rules
                  :rules="[
                    val => !!val || 'E-mail é obrigatório',
                    val => /.+@.+\..+/.test(val) || 'E-mail inválido'
                  ]"
                >
                  <template v-slot:prepend>
                    <q-icon name="email" />
                  </template>
                </q-input>
              </div>

              <div class="col-12 col-md-6">
                <q-select
                  v-model="form.role"
                  :options="roleOptions"
                  label="Função *"
                  filled
                  emit-value
                  map-options
                  lazy-rules
                  :rules="[val => !!val || 'Função é obrigatória']"
                >
                  <template v-slot:prepend>
                    <q-icon name="badge" />
                  </template>
                </q-select>
              </div>

              <div class="col-12 col-md-6">
                <q-input
                  v-model="form.password"
                  :type="showPassword ? 'text' : 'password'"
                  label="Senha *"
                  filled
                  lazy-rules
                  :rules="[
                    val => !!val || 'Senha é obrigatória',
                    val => val.length >= 6 || 'Senha deve ter pelo menos 6 caracteres'
                  ]"
                >
                  <template v-slot:prepend>
                    <q-icon name="lock" />
                  </template>
                  <template v-slot:append>
                    <q-icon
                      :name="showPassword ? 'visibility_off' : 'visibility'"
                      class="cursor-pointer"
                      @click="showPassword = !showPassword"
                    />
                  </template>
                </q-input>
              </div>

              <div class="col-12 col-md-6">
                <q-input
                  v-model="form.password_confirmation"
                  :type="showPasswordConfirmation ? 'text' : 'password'"
                  label="Confirmar Senha *"
                  filled
                  lazy-rules
                  :rules="[
                    val => !!val || 'Confirmação de senha é obrigatória',
                    val => val === form.password || 'As senhas não coincidem'
                  ]"
                >
                  <template v-slot:prepend>
                    <q-icon name="lock" />
                  </template>
                  <template v-slot:append>
                    <q-icon
                      :name="showPasswordConfirmation ? 'visibility_off' : 'visibility'"
                      class="cursor-pointer"
                      @click="showPasswordConfirmation = !showPasswordConfirmation"
                    />
                  </template>
                </q-input>
              </div>
            </div>

            <div class="row q-col-gutter-md q-mt-md">
              <div class="col-12 col-sm-6">
                <q-btn
                  label="Cancelar"
                  color="grey"
                  flat
                  class="full-width action-btn"
                  size="lg"
                  @click="router.back()"
                  :disable="usersStore.loading"
                />
              </div>
              <div class="col-12 col-sm-6">
                <q-btn
                  type="submit"
                  label="Criar Usuário"
                  color="positive"
                  class="full-width action-btn"
                  size="lg"
                  :loading="usersStore.loading"
                  :disable="usersStore.loading"
                  unelevated
                >
                  <template v-slot:loading>
                    <q-spinner-hourglass class="on-left" />
                    Criando...
                  </template>
                </q-btn>
              </div>
            </div>
          </q-form>
        </q-card-section>
      </q-card>
    </div>
  </q-page>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUsersStore } from '../../stores/users'
import type { CreateUserRequest } from '../../types'

const router = useRouter()
const usersStore = useUsersStore()

const form = ref<CreateUserRequest>({
  name: '',
  email: '',
  password: '',
  password_confirmation: '',
  role: 'user'
})

const showPassword = ref(false)
const showPasswordConfirmation = ref(false)

const roleOptions = [
  { label: 'Usuário', value: 'user' },
  { label: 'Administrador', value: 'admin' }
]

async function handleSubmit() {
  try {
    await usersStore.createUser(form.value)
    router.push({ name: 'users' })
  } catch (error) {
    console.error('Error creating user:', error)
  }
}
</script>

<style scoped>
.user-create-page {
  background-color: #f5f5f5;
  min-height: 100vh;
}

.bg-gradient {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 0 0 24px 24px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
}

.container {
  max-width: 900px;
  margin: 0 auto;
}

.form-card {
  border-radius: 16px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
}

.action-btn {
  border-radius: 8px;
  font-weight: 600;
}

:deep(.q-field--filled .q-field__control) {
  border-radius: 8px;
}
</style>

