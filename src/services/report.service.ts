import { httpService } from './http.service'
import type {
  GenerateReportRequest,
  GenerateReportResponse,
  ListReportsResponse,
} from '@/types/report.types'

export class ReportService {
  async generateReport(data: GenerateReportRequest): Promise<GenerateReportResponse> {
    return httpService.request<GenerateReportResponse>('/api/generate-report', {
      method: 'POST',
      body: JSON.stringify(data),
    })
  }

  async getReport(id: number): Promise<Blob> {
    return httpService.request<Blob>(`/api/get-report/${id}`, {
      method: 'GET',
    })
  }

  async listReports(): Promise<ListReportsResponse> {
    return httpService.request<ListReportsResponse>('/api/list-reports', {
      method: 'GET',
    })
  }

  async downloadReport(id: number, filename: string): Promise<void> {
    const blob = await this.getReport(id)
    const url = window.URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = filename || `reporte_${id}.xlsx`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    window.URL.revokeObjectURL(url)
  }
}

export const reportService = new ReportService()
