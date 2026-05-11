<template>
  <v-app-bar color="primary" density="comfortable" elevation="1">
    <v-app-bar-title>
      <router-link class="text-white text-decoration-none" to="/domains">Monitool</router-link>
    </v-app-bar-title>

    <template #append>
      <v-btn prepend-icon="mdi-monitor-dashboard" to="/domains" variant="text">Domains</v-btn>

      <v-menu v-if="me">
        <template #activator="{ props }">
          <v-btn v-bind="props" prepend-icon="mdi-account-circle" variant="text">
            {{ me.name }}
          </v-btn>
        </template>

        <v-list density="compact">
          <v-list-item disabled>
            <v-list-item-title>{{ me.email }}</v-list-item-title>
          </v-list-item>

          <v-divider />

          <v-list-item :disabled="logoutMutation.isPending.value" prepend-icon="mdi-logout" @click="handleLogout">
            <v-list-item-title>Log out</v-list-item-title>
          </v-list-item>
        </v-list>
      </v-menu>
    </template>
  </v-app-bar>

  <v-main>
    <v-container>
      <slot />
    </v-container>
  </v-main>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'

import { useLogoutMutation, useMeQuery } from '@/api/auth/auth.queries'

const router = useRouter()
const { data: me } = useMeQuery()
const logoutMutation = useLogoutMutation()

async function handleLogout() {
  await logoutMutation.mutateAsync()
  await router.push('/login')
}
</script>
