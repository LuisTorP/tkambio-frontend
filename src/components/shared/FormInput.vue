<script setup lang="ts">
interface FormInputProps {
  id: string
  label?: string
  modelValue: string | number
  type?: 'text' | 'email' | 'password' | 'date' | 'number'
  placeholder?: string
  required?: boolean
  disabled?: boolean
  error?: string
}

withDefaults(defineProps<FormInputProps>(), {
  type: 'text',
  required: false,
  disabled: false,
})

const emit = defineEmits<{
  'update:modelValue': [value: string | number]
}>()

const handleInput = (event: Event) => {
  const target = event.target as HTMLInputElement
  emit('update:modelValue', target.value)
}
</script>

<template>
  <div class="form-field">
    <div class="input-wrapper">
      <label v-if="label" :for="id" class="form-label">
        {{ label }}
        <span v-if="required" class="required">*</span>
      </label>
      <input
        :id="id"
        :type="type"
        :value="modelValue"
        :placeholder="placeholder"
        :required="required"
        :disabled="disabled"
        class="form-input"
        :class="{ 'has-error': error }"
        @input="handleInput"
      />
    </div>
    <span v-if="error" class="error-message">{{ error }}</span>
  </div>
</template>

<style lang="scss" scoped>
@use '@/assets/styles/variables' as *;
@use '@/assets/styles/mixins' as *;

.form-field {
  display: flex;
  flex-direction: column;
  gap: $spacing-sm;
  margin-bottom: $spacing-lg;
  position: relative;
}

.input-wrapper {
  position: relative;
}

.form-label {
  position: absolute;
  top: -8px;
  left: 8px;
  font-family: $font-family-primary;
  font-size: $font-size-sm;
  font-weight: $font-weight-medium;
  color: $gray-700;
  background-color: $white;
  padding: 0 8px;
  z-index: 1;

  .required {
    color: $error;
    margin-left: 2px;
  }
}

.form-input {
  width: 100%;
  padding: $spacing-md;
  border: $border-width-thin solid $gray-300;
  border-radius: $border-radius-md;
  font-size: $font-size-base;
  font-family: $font-family-primary;
  color: $gray-900;
  background-color: $white;
  transition: border-color $transition-fast;

  &:focus {
    outline: none;
    border-color: $primary-color;
  }

  &:disabled {
    background-color: $gray-100;
    cursor: not-allowed;
    opacity: 0.6;
  }

  &.has-error {
    border-color: $error;
  }

  &::placeholder {
    color: $gray-400;
  }
}

.error-message {
  font-size: $font-size-xs;
  color: $error;
  margin-top: -$spacing-xs;
}
</style>

