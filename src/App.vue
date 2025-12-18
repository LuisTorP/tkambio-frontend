<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import AppHeader from '@/components/core/AppHeader.vue'

const route = useRoute()

const isPrivateRoute = computed(() => {
  return route.path.startsWith('/private')
})
</script>

<template>
  <div class="app">
    <AppHeader v-if="isPrivateRoute" />
    <router-view />
  </div>
</template>

<style lang="scss" scoped>
@use '@/assets/styles/variables' as *;

.app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}
</style>
