<script setup lang="ts">
import { ref, watch, computed } from 'vue'
import BaseButton from '@/components/shared/BaseButton.vue'
import FormTextarea from '@/components/shared/FormTextarea.vue'
import FormInput from '@/components/shared/FormInput.vue'
import { reportService } from '@/services/report.service'

interface ReportFormData {
  id?: number
  description: string
  date_birth_init: string
  date_birth_end: string
}

const props = defineProps<{
  report?: ReportFormData | null
}>()

const emit = defineEmits<{
  close: []
  save: []
}>()

const formData = ref<ReportFormData>({
  description: '',
  date_birth_init: '',
  date_birth_end: '',
})

const loading = ref(false)
const error = ref<string | null>(null)

watch(
  () => props.report,
  (newReport) => {
    if (newReport) {
      formData.value = { ...newReport }
    } else {
      formData.value = {
        description: '',
        date_birth_init: '',
        date_birth_end: '',
      }
    }
  },
  { immediate: true },
)

const handleSave = async () => {
  if (!isFormValid.value) return

  loading.value = true
  error.value = null

  try {
    await reportService.generateReport({
      title: formData.value.description,
      date_birth_init: formData.value.date_birth_init,
      date_birth_end: formData.value.date_birth_end,
    })

    formData.value = {
      description: '',
      date_birth_init: '',
      date_birth_end: '',
    }

    emit('save')
    emit('close')
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Error al generar el reporte'
    console.error('Error al generar reporte:', err)
  } finally {
    loading.value = false
  }
}

const handleClose = () => {
  emit('close')
}

const dateInitError = computed(() => {
  if (
    formData.value.date_birth_init &&
    formData.value.date_birth_end &&
    new Date(formData.value.date_birth_init) > new Date(formData.value.date_birth_end)
  ) {
    return 'La fecha de inicio no puede ser mayor que la fecha de fin'
  }
  return ''
})

const dateEndError = computed(() => {
  if (
    formData.value.date_birth_init &&
    formData.value.date_birth_end &&
    new Date(formData.value.date_birth_init) > new Date(formData.value.date_birth_end)
  ) {
    return 'La fecha de fin no puede ser menor que la fecha de inicio'
  }
  return ''
})

const isFormValid = computed(() => {
  return (
    formData.value.description.trim() !== '' &&
    formData.value.date_birth_init !== '' &&
    formData.value.date_birth_end !== '' &&
    dateInitError.value === '' &&
    dateEndError.value === ''
  )
})
</script>

<template>
  <div class="modal-overlay" @click.self="handleClose">
    <div class="modal-content">
      <div class="modal-header">
        <div class="modal-title-section">
          <h2>Reporte por fecha de nacimiento</h2>
          <p class="modal-subtitle">Ingresa los siguientes datos para generar tu reporte</p>
        </div>
        <button class="btn-close" @click="handleClose">&times;</button>
      </div>

      <div class="modal-body">
        <form @submit.prevent="handleSave">
          <FormTextarea
            id="report-description"
            v-model="formData.description"
            label="Descripción del reporte"
            placeholder="Ingresa la descripción del reporte"
            required
          />

          <p>Fecha de nacimiento</p>

          <div class="date-range-group">
            <FormInput
              id="date-birth-init"
              v-model="formData.date_birth_init"
              type="date"
              label="Inicio"
              required
              :error="dateInitError"
            />
            <FormInput
              id="date-birth-end"
              v-model="formData.date_birth_end"
              type="date"
              label="Fin"
              required
              :error="dateEndError"
            />
          </div>

          <div v-if="error" class="error-message">
            {{ error }}
          </div>

          <div class="modal-actions">
            <BaseButton variant="primary" type="submit" :disabled="!isFormValid || loading">
              {{ loading ? 'Generando...' : 'Guardar' }}
            </BaseButton>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
@use '@/assets/styles/variables' as *;
@use '@/assets/styles/mixins' as *;

.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  @include flex-center;
  z-index: 1000;
  padding: $spacing-md;
}

.modal-content {
  background-color: $white;
  border-radius: $border-radius-lg;
  box-shadow: $shadow-xl;
  width: 100%;
  max-width: 500px;
  max-height: 90vh;
  overflow-y: auto;
  @include custom-scrollbar;
}

.modal-header {
  @include flex-between;
  padding: $spacing-lg;
  align-items: flex-start;

  .modal-title-section {
    flex: 1;

    h2 {
      margin: 0 0 $spacing-xs 0;
      color: $gray-900;
      font-size: $font-size-2xl;
      font-weight: $font-weight-bold;
    }

    .modal-subtitle {
      margin: 0;
      color: $gray-600;
      font-size: $font-size-sm;
      font-weight: $font-weight-normal;
    }
  }
}

.btn-close {
  background: none;
  border: none;
  font-size: $font-size-2xl;
  color: $gray-500;
  cursor: pointer;
  line-height: 1;
  padding: 0;
  width: 32px;
  height: 32px;
  @include flex-center;
  border-radius: $border-radius-sm;
  transition: all $transition-fast;

  &:hover {
    background-color: $gray-100;
    color: $gray-700;
  }
}

.modal-body {
  padding: $spacing-lg;
}

.date-range-group {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: $spacing-md;
  margin-bottom: $spacing-lg;
}

.error-message {
  color: #dc2626;
  background-color: #fef2f2;
  border: 1px solid #fecaca;
  padding: $spacing-md;
  border-radius: $border-radius-sm;
  margin-bottom: $spacing-md;
  font-size: $font-size-sm;
  text-align: center;
}

.modal-actions {
  display: flex;
  gap: $spacing-md;
  justify-content: center;
  margin-top: $spacing-xl;
}
</style>
