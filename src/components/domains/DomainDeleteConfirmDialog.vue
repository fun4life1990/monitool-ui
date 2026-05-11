<template>
  <v-dialog v-model="open" max-width="440" persistent>
    <v-card>
      <v-card-title>Delete domain</v-card-title>

      <v-card-text>
        Are you sure you want to delete
        <strong>{{ domain?.name || domain?.url }}</strong>? This will also remove its check history.
      </v-card-text>

      <v-card-actions>
        <v-spacer />
        <v-btn :disabled="deleteMutation.isPending.value" variant="text" @click="close">Cancel</v-btn>
        <v-btn color="error" :loading="deleteMutation.isPending.value" @click="confirm">Delete</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script setup lang="ts">
import type { DomainDto } from '@/api/domains/dto/responses/domain.dto'
import { useDeleteDomainMutation } from '@/api/domains/domains.queries'

const props = defineProps<{
  domain: DomainDto | null
}>()

const open = defineModel<boolean>({ required: true })
const emit = defineEmits<{ deleted: [id: number] }>()

const deleteMutation = useDeleteDomainMutation()

async function confirm() {
  if (!props.domain) return
  const id = props.domain.id
  await deleteMutation.mutateAsync(id)
  emit('deleted', id)
  close()
}

function close() {
  open.value = false
}
</script>
