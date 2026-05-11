<template>
  <v-data-table-server
    :headers="headers"
    hover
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
      <v-chip v-if="item.last_status" :color="item.last_status === 'up' ? 'success' : 'error'" size="small">
        {{ item.last_status.toUpperCase() }}
      </v-chip>

      <span v-else class="text-medium-emphasis">—</span>
    </template>

    <template #item.url="{ item }">
      <div class="d-flex flex-column">
        <a class="text-primary" :href="item.url" rel="noopener" target="_blank">{{ item.url }}</a>
        <small v-if="item.name" class="text-medium-emphasis">{{ item.name }}</small>
      </div>
    </template>

    <template #item.method="{ item }">
      <v-chip size="x-small" variant="outlined">{{ item.method }}</v-chip>
    </template>

    <template #item.interval_seconds="{ item }">{{ item.interval_seconds }}s</template>
    <template #item.timeout_ms="{ item }">{{ item.timeout_ms }}ms</template>

    <template #item.is_active="{ item }">
      <v-icon v-if="item.is_active" color="success" icon="mdi-check-circle" />
      <v-icon v-else color="grey" icon="mdi-pause-circle" />
    </template>

    <template #item.last_checked_at="{ item }">
      {{ item.last_checked_at ? new Date(item.last_checked_at).toLocaleString() : '—' }}
    </template>

    <template #item.actions="{ item }">
      <v-btn icon="mdi-pencil" size="small" :to="`/domains/${item.id}`" variant="text" />
      <v-btn color="error" icon="mdi-delete" size="small" variant="text" @click="$emit('delete', item)" />
    </template>

    <template #no-data>
      <div class="py-8 text-center text-medium-emphasis">
        No domains yet. Click "Add domain" to create your first one.
      </div>
    </template>
  </v-data-table-server>
</template>

<script setup lang="ts">
import type { DomainDto } from '@/api/domains/dto/responses/domain.dto'

defineProps<{
  items: DomainDto[]
  totalItems: number
  page: number
  perPage: number
  loading?: boolean
}>()

defineEmits<{
  'update:page': [page: number]
  delete: [domain: DomainDto]
}>()

const headers = [
  { title: 'Status', key: 'status', sortable: false, width: 100 },
  { title: 'URL', key: 'url', sortable: false },
  { title: 'Method', key: 'method', sortable: false, width: 90 },
  { title: 'Interval', key: 'interval_seconds', sortable: false, width: 110 },
  { title: 'Timeout', key: 'timeout_ms', sortable: false, width: 110 },
  { title: 'Active', key: 'is_active', sortable: false, width: 80 },
  { title: 'Last checked', key: 'last_checked_at', sortable: false },
  { title: '', key: 'actions', sortable: false, align: 'end' as const, width: 110 },
]
</script>
