<template>
  <div class="d-flex align-center mb-4">
    <h1 class="text-h5">Domains</h1>
    <v-spacer />
    <v-btn color="primary" prepend-icon="mdi-plus" @click="createDialogOpen = true">Add domain</v-btn>
  </div>

  <v-alert v-if="isError" class="mb-4" type="error" variant="tonal">
    {{ errorMessage }}
  </v-alert>

  <DomainsTable
    :items="data?.data ?? []"
    :loading="isFetching"
    :page="page"
    :per-page="data?.meta.per_page ?? 15"
    :total-items="data?.meta.total ?? 0"
    @delete="onDelete"
    @update:page="page = $event"
  />

  <DomainCreateDialog v-model="createDialogOpen" />
  <DomainDeleteConfirmDialog v-model="deleteDialogOpen" :domain="domainToDelete" />
</template>

<script setup lang="ts">
import type { DomainDto } from '@/api/domains/dto/responses/domain.dto'
import { useRouteQuery } from '@vueuse/router'
import { computed, ref } from 'vue'
import { extractErrorMessage } from '@/api/_shared/error.dto'
import { useDomainsQuery } from '@/api/domains/domains.queries'
import DomainCreateDialog from '@/components/domains/DomainCreateDialog.vue'
import DomainDeleteConfirmDialog from '@/components/domains/DomainDeleteConfirmDialog.vue'
import DomainsTable from '@/components/domains/DomainsTable.vue'

const page = useRouteQuery<number>('page', 1, { transform: v => Math.max(1, Number(v) || 1) })

const { data, isFetching, isError, error } = useDomainsQuery(page)
const errorMessage = computed(() => extractErrorMessage(error.value))

const createDialogOpen = ref(false)
const deleteDialogOpen = ref(false)
const domainToDelete = ref<DomainDto | null>(null)

function onDelete(domain: DomainDto) {
  domainToDelete.value = domain
  deleteDialogOpen.value = true
}
</script>
