<template>
  <q-layout view="hHh lpR fFf">
    <q-header elevated class="bg-primary text-white">
      <q-toolbar>
        <q-btn
          flat
          dense
          round
          icon="menu"
          aria-label="Menu"
          @click="toggleLeftDrawer"
        />

        <q-toolbar-title class="flex items-center">
          <q-icon name="admin_panel_settings" size="32px" class="q-mr-sm" />
          <span class="text-weight-bold">Sistema Admin</span>
        </q-toolbar-title>

        <q-space />

        <div class="flex items-center q-gutter-md">
          <div class="user-info text-right q-mr-sm gt-xs">
            <div class="text-weight-medium">{{ authStore.user?.name }}</div>
            <div class="text-caption">
              <q-badge
                :color="authStore.isAdmin ? 'orange' : 'blue'"
                :label="authStore.isAdmin ? 'Admin' : 'Usuário'"
              />
            </div>
          </div>

          <q-btn-dropdown flat round dense icon="account_circle">
            <q-list>
              <q-item>
                <q-item-section avatar>
                  <q-avatar color="primary" text-color="white" icon="person" />
                </q-item-section>
                <q-item-section>
                  <q-item-label>{{ authStore.user?.name }}</q-item-label>
                  <q-item-label caption>{{ authStore.user?.email }}</q-item-label>
                </q-item-section>
              </q-item>

              <q-separator />

              <q-item clickable v-close-popup @click="handleLogout">
                <q-item-section avatar>
                  <q-icon name="logout" color="negative" />
                </q-item-section>
                <q-item-section>
                  <q-item-label>Sair</q-item-label>
                </q-item-section>
              </q-item>
            </q-list>
          </q-btn-dropdown>
        </div>
      </q-toolbar>
    </q-header>

    <q-drawer
      v-model="leftDrawerOpen"
      show-if-above
      bordered
      class="bg-grey-1"
    >
      <q-list padding class="menu-list">
        <q-item-label header class="text-weight-bold text-primary">
          Menu Principal
        </q-item-label>

        <q-item
          clickable
          v-ripple
          :active="route.name === 'dashboard'"
          @click="router.push({ name: 'dashboard' })"
          active-class="bg-primary text-white"
        >
          <q-item-section avatar>
            <q-icon name="dashboard" />
          </q-item-section>
          <q-item-section>
            <q-item-label>Dashboard</q-item-label>
          </q-item-section>
        </q-item>

        <q-item
          clickable
          v-ripple
          :active="route.path.startsWith('/users')"
          @click="router.push({ name: 'users' })"
          active-class="bg-primary text-white"
        >
          <q-item-section avatar>
            <q-icon name="people" />
          </q-item-section>
          <q-item-section>
            <q-item-label>Usuários</q-item-label>
          </q-item-section>
        </q-item>

        <q-separator class="q-my-md" />

        <q-item
          clickable
          v-ripple
          @click="handleLogout"
        >
          <q-item-section avatar>
            <q-icon name="logout" color="negative" />
          </q-item-section>
          <q-item-section>
            <q-item-label>Sair</q-item-label>
          </q-item-section>
        </q-item>
      </q-list>
    </q-drawer>

    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { Dialog } from 'quasar'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()

const leftDrawerOpen = ref(false)

function toggleLeftDrawer() {
  leftDrawerOpen.value = !leftDrawerOpen.value
}

function handleLogout() {
  Dialog.create({
    title: 'Confirmar Saída',
    message: 'Tem certeza que deseja sair do sistema?',
    cancel: {
      label: 'Cancelar',
      flat: true,
      color: 'grey'
    },
    ok: {
      label: 'Sair',
      color: 'negative',
      flat: true
    },
    persistent: true
  }).onOk(() => {
    authStore.logout()
  })
}
</script>

<style scoped>
.menu-list {
  padding-top: 24px;
}

.menu-list .q-item {
  border-radius: 8px;
  margin: 4px 8px;
  transition: all 0.3s ease;
}

.menu-list .q-item:hover {
  background-color: rgba(102, 126, 234, 0.1);
}

.menu-list .q-item.bg-primary {
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
}

.user-info {
  line-height: 1.3;
}

:deep(.q-toolbar) {
  min-height: 64px;
}
</style>

