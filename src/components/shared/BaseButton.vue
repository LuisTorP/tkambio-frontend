<script setup lang="ts">
interface BaseButtonProps {
  variant?: 'primary' | 'secondary' | 'outline'
  disabled?: boolean
  type?: 'button' | 'submit' | 'reset'
}

withDefaults(defineProps<BaseButtonProps>(), {
  variant: 'secondary',
  disabled: false,
  type: 'button',
})
</script>

<template>
  <button :type="type" :disabled="disabled" class="btn" :class="`btn-${variant}`">
    <slot />
  </button>
</template>

<style lang="scss" scoped>
@use '@/assets/styles/variables' as *;
@use '@/assets/styles/mixins' as *;

.btn {
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  padding: 12px 40px;
  gap: 10px;
  width: 187px;
  height: 43px;
  box-shadow: 0px 4px 4px rgba(0, 0, 0, 0.25);
  border-radius: 50px;
  border: none;
  cursor: pointer;
  font-family: $font-family-primary;
  font-size: $font-size-base;
  font-weight: $font-weight-medium;
  transition: all $transition-base;
  flex: none;
  order: 1;
  flex-grow: 0;

  &:disabled {
    background: #cfcfcf !important;
    color: $gray-600 !important;
    cursor: not-allowed;
    box-shadow: none;
  }

  &.btn-secondary {
    background: $secondary-color;
    color: $black;

    &:hover:not(:disabled) {
      background: $secondary-dark;
    }

    &:active:not(:disabled) {
      background: $secondary-darker;
    }
  }

  &.btn-primary {
    background: $secondary-color;
    color: $white;

    &:hover:not(:disabled) {
      background: $secondary-dark;
    }

    &:active:not(:disabled) {
      background: $secondary-darker;
    }
  }

  &.btn-outline {
    background: transparent;
    border: $border-width-medium solid $secondary-color;
    color: $secondary-color;
    box-shadow: none;

    &:hover:not(:disabled) {
      background: $secondary-color;
      color: $white;
      box-shadow: 0px 4px 4px rgba(0, 0, 0, 0.25);
    }

    &:disabled {
      background: #cfcfcf !important;
      border-color: #cfcfcf !important;
      color: $gray-600 !important;
    }
  }
}
</style>
