<template>
  <v-main class="bg-grey-lighten-4">
    <v-container class="fill-height d-flex align-center justify-center" fluid>
      <v-card class="pa-6 w-100" elevation="4" max-width="420" rounded="lg">
        <slot />
      </v-card>
    </v-container>
  </v-main>
</template>

<script setup lang="ts"></script>
