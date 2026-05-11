<template>
  <div>
    <h1 class="text-h5 mb-4 text-center">Create your account</h1>

    <v-alert v-if="generalError" class="mb-4" closable type="error" variant="tonal" @click:close="generalError = ''">
      {{ generalError }}
    </v-alert>

    <v-form ref="formRef" validate-on="submit" @submit.prevent="onSubmit">
      <v-text-field
        v-model="form.name"
        autocomplete="name"
        :disabled="registerMutation.isPending.value"
        :error-messages="serverErrors.name"
        label="Name"
        :rules="[rules.required(), rules.maxLength(255)]"
      />

      <v-text-field
        v-model="form.email"
        autocomplete="email"
        :disabled="registerMutation.isPending.value"
        :error-messages="serverErrors.email"
        label="Email"
        :rules="[rules.required(), rules.email()]"
        type="email"
      />

      <v-text-field
        v-model="form.password"
        autocomplete="new-password"
        :disabled="registerMutation.isPending.value"
        :error-messages="serverErrors.password"
        label="Password"
        :rules="[rules.required(), rules.maxLength(64), v => (!!v && v.length >= 8) || 'At least 8 characters']"
        type="password"
      />

      <v-text-field
        v-model="form.password_confirmation"
        autocomplete="new-password"
        :disabled="registerMutation.isPending.value"
        :error-messages="serverErrors.password_confirmation"
        label="Confirm password"
        :rules="[rules.required(), rules.sameAs(() => form.password, 'Passwords do not match')]"
        type="password"
      />

      <v-btn block class="mt-2" color="primary" :loading="registerMutation.isPending.value" size="large" type="submit">
        Create account
      </v-btn>
    </v-form>

    <div class="text-center mt-4">
      <router-link class="text-primary" to="/login">Already have an account? Sign in</router-link>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'

import { extractErrorMessage, extractFieldErrors } from '@/api/_shared/error.dto'
import { useRegisterMutation } from '@/api/auth/auth.queries'
import { rules } from '@/composables/useFormRules'

const router = useRouter()
const registerMutation = useRegisterMutation()

const form = reactive({
  name: '',
  email: '',
  password: '',
  password_confirmation: '',
})
const serverErrors = ref<Record<string, string[]>>({})
const generalError = ref('')
const formRef = ref<{ validate: () => Promise<{ valid: boolean }> } | null>(null)

async function onSubmit() {
  const valid = await formRef.value?.validate()
  if (!valid?.valid) return

  serverErrors.value = {}
  generalError.value = ''

  try {
    await registerMutation.mutateAsync({ ...form })
    await router.push('/domains')
  } catch (error) {
    serverErrors.value = extractFieldErrors(error)
    if (Object.keys(serverErrors.value).length === 0) {
      generalError.value = extractErrorMessage(error)
    }
  }
}
</script>
