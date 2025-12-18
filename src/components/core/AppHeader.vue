<script setup lang="ts">
defineProps<{
  title?: string
}>()
</script>

<template>
  <header class="app-header">
    <div class="header-content">
      <h1 v-if="title" class="header-title">{{ title }}</h1>
      <slot name="default">
        <div class="header-default">
          <img src="/logotype/logotype.svg" alt="Tkambio" />
        </div>
      </slot>
      <slot name="actions"></slot>
    </div>
  </header>
</template>

<style lang="scss" scoped>
@use '@/assets/styles/variables' as *;
@use '@/assets/styles/mixins' as *;

.app-header {
  background: linear-gradient(180deg, #02adf1 -2.37%, #4562e6 124.84%, #4563e6 124.84%);
  box-shadow: 0px 4px 4px rgba(0, 0, 0, 0.25);
  width: 100%;
  padding: $spacing-lg $spacing-xl;
  position: sticky;
  top: 0;
  z-index: 100;
}

.header-content {
  @include flex-between;
  max-width: 1280px;
  margin: 0 auto;
}

.header-title {
  margin: 0;
  color: $white;
  font-size: $font-size-2xl;
  font-weight: $font-weight-bold;

  @include respond-to(md) {
    font-size: $font-size-3xl;
  }
}

.header-default {
  @include flex-center;
  flex: 1;
}
</style>
