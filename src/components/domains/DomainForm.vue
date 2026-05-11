<template>
  <v-form ref="formRef" validate-on="submit" @submit.prevent="handleSubmit">
    <v-text-field
      v-model="local.name"
      :disabled="submitting"
      :error-messages="serverErrors.name"
      label="Display name (optional)"
      :rules="[rules.maxLength(255)]"
    />

    <v-text-field
      v-model="local.url"
      :disabled="submitting"
      :error-messages="serverErrors.url"
      label="URL"
      placeholder="https://example.com"
      :rules="[rules.required(), rules.url(), rules.maxLength(2048)]"
    />

    <v-select
      v-model="local.method"
      :disabled="submitting"
      :error-messages="serverErrors.method"
      :items="['GET', 'HEAD']"
      label="HTTP method"
      :rules="[rules.required()]"
    />

    <v-row dense>
      <v-col cols="12" sm="6">
        <v-text-field
          v-model.number="local.interval_seconds"
          :disabled="submitting"
          :error-messages="serverErrors.interval_seconds"
          hint="Between 60 and 86400"
          label="Interval (seconds)"
          persistent-hint
          :rules="[rules.required(), rules.integer(), rules.minNumber(60), rules.maxNumber(86400)]"
          type="number"
        />
      </v-col>

      <v-col cols="12" sm="6">
        <v-text-field
          v-model.number="local.timeout_ms"
          :disabled="submitting"
          :error-messages="serverErrors.timeout_ms"
          hint="Between 1000 and 30000"
          label="Timeout (ms)"
          persistent-hint
          :rules="[rules.required(), rules.integer(), rules.minNumber(1000), rules.maxNumber(30000)]"
          type="number"
        />
      </v-col>
    </v-row>

    <v-text-field
      v-model="local.notify_email"
      clearable
      :disabled="submitting"
      :error-messages="serverErrors.notify_email"
      label="Notify email (optional)"
      :rules="[rules.email()]"
      type="email"
    />

    <v-switch
      v-model="local.is_active"
      class="mb-4"
      color="primary"
      :disabled="submitting"
      hide-details
      label="Active"
    />

    <div class="d-flex justify-end ga-2">
      <slot name="actions" :submitting="submitting" />
    </div>
  </v-form>
</template>

<script setup lang="ts">
import type { CreateDomainRequestDto } from '@/api/domains/dto/requests/create-domain-request.dto'

import { reactive, ref, watch } from 'vue'
import { rules } from '@/composables/useFormRules'

type FormShape = {
  name: string
  url: string
  method: 'GET' | 'HEAD'
  interval_seconds: number
  timeout_ms: number
  notify_email: string
  is_active: boolean
}

const props = defineProps<{
  modelValue?: Partial<FormShape>
  submitting?: boolean
  serverErrors?: Record<string, string[]>
}>()

const emit = defineEmits<{
  submit: [body: CreateDomainRequestDto]
  'update:modelValue': [value: Partial<FormShape>]
}>()

const defaults: FormShape = {
  name: '',
  url: '',
  method: 'GET',
  interval_seconds: 300,
  timeout_ms: 5000,
  notify_email: '',
  is_active: true,
}

const local = reactive<FormShape>({ ...defaults, ...props.modelValue } as FormShape)

watch(
  () => props.modelValue,
  next => {
    if (!next) return
    Object.assign(local, { ...defaults, ...next })
  },
  { deep: true },
)

const formRef = ref<{ validate: () => Promise<{ valid: boolean }> } | null>(null)
const serverErrors = ref(props.serverErrors ?? {})
watch(() => props.serverErrors, v => { serverErrors.value = v ?? {} })

async function handleSubmit() {
  const valid = await formRef.value?.validate()
  if (!valid?.valid) return

  const body: CreateDomainRequestDto = {
    url: local.url,
    name: local.name?.trim() ? local.name.trim() : null,
    method: local.method,
    interval_seconds: Number(local.interval_seconds),
    timeout_ms: Number(local.timeout_ms),
    notify_email: local.notify_email?.trim() ? local.notify_email.trim() : null,
    is_active: local.is_active,
  }
  emit('submit', body)
  emit('update:modelValue', { ...local })
}

defineExpose({
  submit: handleSubmit,
  reset: () => Object.assign(local, defaults),
})
</script>
