<template>
  <v-data-table-server
    :headers="headers"
    :items="items"
    :items-length="totalItems"
    :items-per-page="perPage"
    :items-per-page-options="[]"
    items-per-page-text=""
    :loading="loading"
    :page="page"
    @update:page="$emit('update:page', $event)"
  >
    <template #item.status="{ item }">
      <v-chip :color="item.status === 'up' ? 'success' : 'error'" size="small">
        {{ item.status.toUpperCase() }}
      </v-chip>
    </template>

    <template #item.http_status="{ item }">
      <span v-if="item.http_status !== null">{{ item.http_status }}</span>
      <span v-else class="text-medium-emphasis">—</span>
    </template>

    <template #item.response_time_ms="{ item }">
      <span v-if="item.response_time_ms !== null">{{ item.response_time_ms }} ms</span>
      <span v-else class="text-medium-emphasis">—</span>
    </template>

    <template #item.method="{ item }">
      <v-chip size="x-small" variant="outlined">{{ item.method }}</v-chip>
    </template>

    <template #item.error="{ item }">
      <span v-if="item.error" class="text-error">{{ item.error }}</span>
      <span v-else class="text-medium-emphasis">—</span>
    </template>

    <template #item.checked_at="{ item }">
      {{ new Date(item.checked_at).toLocaleString() }}
    </template>

    <template #no-data>
      <div class="py-8 text-center text-medium-emphasis">No checks recorded yet.</div>
    </template>
  </v-data-table-server>
</template>

<script setup lang="ts">
import type { DomainCheckDto } from '@/api/checks/dto/responses/domain-check.dto'

defineProps<{
  items: DomainCheckDto[]
  totalItems: number
  page: number
  perPage: number
  loading?: boolean
}>()

defineEmits<{
  'update:page': [page: number]
}>()

const headers = [
  { title: 'Status', key: 'status', sortable: false, width: 90 },
  { title: 'HTTP', key: 'http_status', sortable: false, width: 80 },
  { title: 'Response time', key: 'response_time_ms', sortable: false, width: 150 },
  { title: 'Method', key: 'method', sortable: false, width: 90 },
  { title: 'Error', key: 'error', sortable: false },
  { title: 'Checked at', key: 'checked_at', sortable: false, width: 200 },
]
</script>
