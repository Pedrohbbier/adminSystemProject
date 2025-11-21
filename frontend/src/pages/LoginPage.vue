<template>
  <q-layout view="hHh lpR fFf">
    <q-page-container>
      <q-page class="login-page flex flex-center">
        <div class="login-container">
          <q-card class="login-card" flat bordered>
            <q-card-section class="text-center q-pt-xl">
              <div class="logo-container">
                <q-icon name="admin_panel_settings" size="80px" color="primary" />
              </div>
              <div class="text-h4 text-weight-bold q-mt-md text-primary">
                Sistema Administrativo
              </div>
              <div class="text-subtitle2 text-grey-7 q-mt-sm">
                Faça login para continuar
              </div>
            </q-card-section>

            <q-card-section class="q-px-xl q-pb-xl">
              <q-form @submit="handleLogin" class="q-gutter-md">
                <q-input
                  v-model="form.email"
                  type="email"
                  label="E-mail"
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

                <q-input
                  v-model="form.password"
                  :type="showPassword ? 'text' : 'password'"
                  label="Senha"
                  filled
                  lazy-rules
                  :rules="[val => !!val || 'Senha é obrigatória']"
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

                <div class="q-mt-xl">
                  <q-btn
                    type="submit"
                    label="Entrar"
                    color="primary"
                    size="lg"
                    class="full-width"
                    :loading="authStore.loading"
                    :disable="authStore.loading"
                    unelevated
                  >
                    <template v-slot:loading>
                      <q-spinner-hourglass class="on-left" />
                      Entrando...
                    </template>
                  </q-btn>
                </div>
              </q-form>

              <div class="q-mt-lg text-center">
                <div class="text-caption text-grey-7">
                  Credenciais de teste:
                </div>
                <div class="text-caption text-grey-8 q-mt-xs">
                  <strong>Admin:</strong> admin@teste.com / 123456
                </div>
                <div class="text-caption text-grey-8">
                  <strong>Usuário:</strong> user1@teste.com / 123456
                </div>
              </div>
            </q-card-section>
          </q-card>
        </div>
      </q-page>
    </q-page-container>
  </q-layout>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useAuthStore } from '../stores/auth'
import type { LoginRequest } from '../types'

const authStore = useAuthStore()

const form = ref<LoginRequest>({
  email: '',
  password: ''
})

const showPassword = ref(false)

async function handleLogin() {
  try {
    await authStore.login(form.value)
  } catch (error) {
    console.error('Login failed:', error)
  }
}
</script>

<style scoped>
.login-page {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 100vh;
}

.login-container {
  width: 100%;
  max-width: 500px;
  padding: 20px;
}

.login-card {
  border-radius: 16px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  background: white;
}

.logo-container {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 120px;
  height: 120px;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  box-shadow: 0 8px 24px rgba(102, 126, 234, 0.4);
}

.logo-container .q-icon {
  color: white !important;
}

:deep(.q-field--filled .q-field__control) {
  border-radius: 8px;
}

:deep(.q-btn) {
  border-radius: 8px;
  font-weight: 600;
  letter-spacing: 0.5px;
}
</style>

