<template>
  <v-dialog v-model="open" max-width="640" persistent>
    <v-card>
      <v-card-title>Add domain</v-card-title>

      <v-card-text>
        <v-alert v-if="generalError" class="mb-4" type="error" variant="tonal">
          {{ generalError }}
        </v-alert>

        <DomainForm
          ref="formRef"
          :server-errors="serverErrors"
          :submitting="createMutation.isPending.value"
          @submit="onSubmit"
        >
          <template #actions="{ submitting }">
            <v-btn :disabled="submitting" variant="text" @click="close">Cancel</v-btn>
            <v-btn color="primary" :loading="submitting" type="submit">Create</v-btn>
          </template>
        </DomainForm>
      </v-card-text>
    </v-card>
  </v-dialog>
</template>

<script setup lang="ts">
import type { CreateDomainRequestDto } from '@/api/domains/dto/requests/create-domain-request.dto'

import { ref, watch } from 'vue'
import { extractErrorMessage, extractFieldErrors } from '@/api/_shared/error.dto'
import { useCreateDomainMutation } from '@/api/domains/domains.queries'
import DomainForm from './DomainForm.vue'

const open = defineModel<boolean>({ required: true })

const createMutation = useCreateDomainMutation()
const serverErrors = ref<Record<string, string[]>>({})
const generalError = ref('')
const formRef = ref<InstanceType<typeof DomainForm> | null>(null)

watch(open, isOpen => {
  if (isOpen) {
    serverErrors.value = {}
    generalError.value = ''
    formRef.value?.reset()
  }
})

async function onSubmit(body: CreateDomainRequestDto) {
  serverErrors.value = {}
  generalError.value = ''
  try {
    await createMutation.mutateAsync(body)
    close()
  } catch (error) {
    serverErrors.value = extractFieldErrors(error)
    if (Object.keys(serverErrors.value).length === 0) {
      generalError.value = extractErrorMessage(error)
    }
  }
}

function close() {
  open.value = false
}
</script>
