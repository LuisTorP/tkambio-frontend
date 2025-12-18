<script setup lang="ts">
import ReportTable from '@/components/reports/ReportTable.vue'
import ReportModal from '@/components/reports/ReportModal.vue'
import BaseButton from '@/components/shared/BaseButton.vue'
import { ref } from 'vue'
import type { ComponentPublicInstance } from 'vue'

interface ReportTableInstance extends ComponentPublicInstance {
  loadReports: () => Promise<void>
}

const isModalOpen = ref(false)
const selectedReport = ref(null)
const reportTableRef = ref<ReportTableInstance | null>(null)

const openModal = (report = null) => {
  selectedReport.value = report
  isModalOpen.value = true
}

const closeModal = () => {
  isModalOpen.value = false
  selectedReport.value = null
}

const handleReportSaved = () => {
  closeModal()
  if (reportTableRef.value) {
    reportTableRef.value.loadReports()
  }
}
</script>

<template>
  <div class="reports-view">
    <div class="container">
      <div class="reports-header">
        <h1>Generador de reportes TK</h1>
      </div>

      <div class="reports-content">
        <ReportTable ref="reportTableRef" />
      </div>

      <div class="reports-actions">
        <BaseButton variant="primary" @click="openModal()"> Crear Reporte </BaseButton>
      </div>
    </div>

    <ReportModal
      v-if="isModalOpen"
      :report="selectedReport"
      @close="closeModal"
      @save="handleReportSaved"
    />
  </div>
</template>

<style lang="scss" scoped>
@use '@/assets/styles/variables' as *;
@use '@/assets/styles/mixins' as *;

.reports-view {
  min-height: 100vh;
  background-color: $gray-50;
  padding: $spacing-xl;
}

.reports-header {
  margin-bottom: $spacing-xl;

  h1 {
    margin: 0;
    text-align: center;
    color: $gray-900;
    @include text-3xl;
  }
}

.reports-content {
  background-color: $white;
  border-radius: $border-radius-lg;
  box-shadow: $shadow-md;
  overflow: hidden;
}

.reports-actions {
  margin-top: 30px;
  display: flex;
  justify-content: center;
}
</style>
