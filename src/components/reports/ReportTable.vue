<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { reportService } from '@/services/report.service'
import type { Report } from '@/types/report.types'

const tableReports = ref<Report[]>([])
const loading = ref(false)
const error = ref<string | null>(null)
const downloadingIds = ref<Set<number>>(new Set())

const formatDate = (date: string) => {
  if (!date) return '-'
  return new Date(date).toLocaleDateString('es-ES', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  })
}

const loadReports = async () => {
  loading.value = true
  error.value = null
  try {
    const response = await reportService.listReports()
    if (response.success) {
      tableReports.value = response.data
    } else {
      error.value = 'Error al cargar los reportes'
    }
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Error desconocido'
    console.error('Error al cargar reportes:', err)
  } finally {
    loading.value = false
  }
}

const handleDownload = async (report: Report) => {
  if (!report.id || downloadingIds.value.has(report.id)) return

  downloadingIds.value.add(report.id)
  try {
    await reportService.downloadReport(report.id, `${report.title}.xlsx`)
  } catch (err) {
    console.error('Error al descargar reporte:', err)
    alert('Error al descargar el reporte. Por favor, intente nuevamente.')
  } finally {
    downloadingIds.value.delete(report.id)
  }
}

const isDownloading = (reportId?: number) => {
  if (!reportId) return false
  return downloadingIds.value.has(reportId)
}

onMounted(() => {
  loadReports()
})

defineExpose({
  loadReports,
})
</script>

<template>
  <div class="report-table-container">
    <table class="report-table">
      <thead>
        <tr>
          <th>Nombre</th>
          <th>Fecha de Creación</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        <tr v-if="loading">
          <td colspan="3" class="loading-row">
            <div class="loader-container">
              <div class="spinner"></div>
              <span>Cargando reportes...</span>
            </div>
          </td>
        </tr>
        <tr v-else-if="error">
          <td colspan="3" class="error-row">
            {{ error }}
          </td>
        </tr>
        <tr v-else-if="tableReports.length === 0">
          <td colspan="3" class="empty-row">No hay reportes disponibles</td>
        </tr>
        <tr v-else v-for="report in tableReports" :key="report.id">
          <td>{{ report.title }}</td>
          <td>{{ formatDate(report.created_at) }}</td>
          <td>
            <button
              class="btn-download"
              :class="{ downloading: isDownloading(report.id) }"
              :disabled="isDownloading(report.id)"
              @click="handleDownload(report)"
            >
              <div v-if="isDownloading(report.id)" class="download-loader">
                <div class="spinner-small"></div>
              </div>
              <span v-else>Descargar</span>
              <svg
                v-if="!isDownloading(report.id)"
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <g :clip-path="`url(#clip0_${report.id || 'default'})`">
                  <path
                    d="M15.8333 7.5H12.5V2.5H7.5V7.5H4.16667L10 13.3333L15.8333 7.5ZM9.16667 9.16667V4.16667H10.8333V9.16667H11.8083L10 10.975L8.19167 9.16667H9.16667ZM4.16667 15H15.8333V16.6667H4.16667V15Z"
                    fill="white"
                  />
                </g>
                <defs>
                  <clipPath :id="`clip0_${report.id || 'default'}`">
                    <rect width="20" height="20" fill="white" />
                  </clipPath>
                </defs>
              </svg>
            </button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style lang="scss" scoped>
@use 'sass:color';
@use '@/assets/styles/variables' as *;
@use '@/assets/styles/mixins' as *;

.report-table-container {
  width: 100%;
  overflow-x: auto;
}

.report-table {
  width: 100%;
  border-collapse: collapse;
  background-color: $primary-color;

  thead {
    th {
      padding: $spacing-md $spacing-lg;
      color: $white;
      font-weight: $font-weight-semibold;
      font-size: $font-size-sm;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      border: $border-width-thin solid #c4c4c4;

      &:first-child {
        text-align: left;
      }

      &:nth-child(2) {
        text-align: center;
      }

      &:last-child {
        text-align: right;
      }
    }
  }

  tbody {
    background-color: $primary-color;

    tr {
      border: $border-width-thin solid #c4c4c4;
      transition: background-color $transition-fast;

      &:hover {
        background-color: $primary-dark;
      }
    }

    td {
      padding: $spacing-md $spacing-lg;
      color: $white;
      font-size: $font-size-sm;
      border: $border-width-thin solid #c4c4c4;

      &:first-child {
        text-align: left;
      }

      &:nth-child(2) {
        text-align: center;
      }

      &:last-child {
        text-align: right;

        .btn-download {
          margin-left: auto;
        }
      }
    }
  }
}

.btn-download {
  display: flex;
  align-items: center;
  gap: $spacing-sm;
  background: none;
  border: none;
  color: $white;
  font-family: $font-family-primary;
  font-size: $font-size-sm;
  font-weight: $font-weight-medium;
  cursor: pointer;
  padding: $spacing-xs;
  border-radius: $border-radius-sm;
  transition: all $transition-fast;
  margin-left: auto;

  &:hover {
    opacity: 0.8;
  }

  svg {
    flex-shrink: 0;
  }

  span {
    white-space: nowrap;
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  &.downloading {
    opacity: 0.8;
  }
}

.loading-row,
.error-row,
.empty-row {
  text-align: center;
  padding: 2rem;
}

.error-row {
  color: #ff6b6b;
}

.loader-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: $spacing-md;
}

.spinner {
  width: 40px;
  height: 40px;
  border: 4px solid rgba(255, 255, 255, 0.3);
  border-top-color: $white;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

.spinner-small {
  width: 16px;
  height: 16px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top-color: $white;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

.download-loader {
  display: flex;
  align-items: center;
  justify-content: center;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
