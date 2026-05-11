<template>
  <div>
    <h1 class="text-h5 mb-4 text-center">Sign in to Monitool</h1>

    <v-alert v-if="generalError" class="mb-4" closable type="error" variant="tonal" @click:close="generalError = ''">
      {{ generalError }}
    </v-alert>

    <v-form ref="formRef" validate-on="submit" @submit.prevent="onSubmit">
      <v-text-field
        v-model="form.email"
        autocomplete="email"
        :disabled="loginMutation.isPending.value"
        :error-messages="serverErrors.email"
        label="Email"
        :rules="[rules.required(), rules.email()]"
        type="email"
      />

      <v-text-field
        v-model="form.password"
        autocomplete="current-password"
        :disabled="loginMutation.isPending.value"
        :error-messages="serverErrors.password"
        label="Password"
        :rules="[rules.required()]"
        type="password"
      />

      <v-btn block class="mt-2" color="primary" :loading="loginMutation.isPending.value" size="large" type="submit">
        Sign in
      </v-btn>
    </v-form>

    <div class="text-center mt-4">
      <router-link class="text-primary" to="/register">Create an account</router-link>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import { extractErrorMessage, extractFieldErrors } from '@/api/_shared/error.dto'
import { useLoginMutation } from '@/api/auth/auth.queries'
import { rules } from '@/composables/useFormRules'

const router = useRouter()
const route = useRoute()
const loginMutation = useLoginMutation()

const form = reactive({ email: '', password: '' })
const serverErrors = ref<Record<string, string[]>>({})
const generalError = ref('')
const formRef = ref<{ validate: () => Promise<{ valid: boolean }> } | null>(null)

async function onSubmit() {
  const valid = await formRef.value?.validate()
  if (!valid?.valid) return

  serverErrors.value = {}
  generalError.value = ''

  try {
    await loginMutation.mutateAsync({ ...form })
    const redirect = typeof route.query.redirect === 'string' ? route.query.redirect : '/domains'
    await router.push(redirect)
  } catch (error) {
    serverErrors.value = extractFieldErrors(error)
    if (Object.keys(serverErrors.value).length === 0) {
      generalError.value = extractErrorMessage(error)
    }
  }
}
</script>
