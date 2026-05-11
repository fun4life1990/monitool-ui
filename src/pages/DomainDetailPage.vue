<template>
  <div class="d-flex align-center mb-4">
    <v-btn icon="mdi-arrow-left" to="/domains" variant="text" />

    <h1 class="text-h5 ml-2">
      {{ domain?.name || domain?.url || 'Domain' }}
    </h1>
  </div>

  <v-row>
    <v-col cols="12" md="6">
      <v-card>
        <v-card-title>Settings</v-card-title>

        <v-card-text>
          <v-skeleton-loader v-if="isLoading" type="article" />

          <template v-else-if="domain">
            <v-alert v-if="updateError" class="mb-4" type="error" variant="tonal">
              {{ updateError }}
            </v-alert>

            <v-alert v-if="updateMutation.isSuccess.value" class="mb-4" type="success" variant="tonal">
              Domain updated.
            </v-alert>

            <DomainForm
              :model-value="initialForm"
              :server-errors="serverErrors"
              :submitting="updateMutation.isPending.value"
              @submit="onSave"
            >
              <template #actions="{ submitting }">
                <v-btn color="error" :disabled="submitting" variant="outlined" @click="deleteDialogOpen = true">
                  Delete
                </v-btn>

                <v-btn color="primary" :loading="submitting" type="submit">Save changes</v-btn>
              </template>
            </DomainForm>
          </template>
        </v-card-text>
      </v-card>
    </v-col>

    <v-col cols="12" md="6">
      <v-card>
        <v-card-title>Check history</v-card-title>

        <v-card-text>
          <ChecksTable
            :items="checks?.data ?? []"
            :loading="checksLoading"
            :page="checksPage"
            :per-page="checks?.meta.per_page ?? 15"
            :total-items="checks?.meta.total ?? 0"
            @update:page="checksPage = $event"
          />
        </v-card-text>
      </v-card>
    </v-col>
  </v-row>

  <DomainDeleteConfirmDialog
    v-model="deleteDialogOpen"
    :domain="domain ?? null"
    @deleted="onDeleted"
  />
</template>

<script setup lang="ts">
import type { CreateDomainRequestDto } from '@/api/domains/dto/requests/create-domain-request.dto'
import { useRouteQuery } from '@vueuse/router'
import { computed, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { extractErrorMessage, extractFieldErrors } from '@/api/_shared/error.dto'
import { useDomainChecksQuery } from '@/api/checks/checks.queries'
import { useDomainQuery, useUpdateDomainMutation } from '@/api/domains/domains.queries'
import ChecksTable from '@/components/checks/ChecksTable.vue'
import DomainDeleteConfirmDialog from '@/components/domains/DomainDeleteConfirmDialog.vue'
import DomainForm from '@/components/domains/DomainForm.vue'

const props = defineProps<{ id: number }>()
const router = useRouter()

const { data: domain, isLoading } = useDomainQuery(() => props.id)

const initialForm = computed(() => {
  if (!domain.value) return undefined
  return {
    name: domain.value.name ?? '',
    url: domain.value.url,
    method: domain.value.method,
    interval_seconds: domain.value.interval_seconds,
    timeout_ms: domain.value.timeout_ms,
    notify_email: domain.value.notify_email ?? '',
    is_active: domain.value.is_active,
  }
})

const updateMutation = useUpdateDomainMutation()
const serverErrors = ref<Record<string, string[]>>({})
const updateError = ref('')

watch(
  () => updateMutation.isPending.value,
  pending => {
    if (pending) {
      serverErrors.value = {}
      updateError.value = ''
    }
  },
)

async function onSave(body: CreateDomainRequestDto) {
  try {
    await updateMutation.mutateAsync({ id: props.id, body })
  } catch (error) {
    serverErrors.value = extractFieldErrors(error)
    if (Object.keys(serverErrors.value).length === 0) {
      updateError.value = extractErrorMessage(error)
    }
  }
}

const checksPage = useRouteQuery<number>('page', 1, { transform: v => Math.max(1, Number(v) || 1) })
const { data: checks, isFetching: checksLoading } = useDomainChecksQuery(() => props.id, checksPage)

const deleteDialogOpen = ref(false)
async function onDeleted() {
  await router.push('/domains')
}
</script>
