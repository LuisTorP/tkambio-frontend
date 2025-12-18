export interface GenerateReportRequest {
  title: string
  date_birth_init: string
  date_birth_end: string
  user_id?: number
}

export interface Report {
  id: number
  title: string
  created_at: string
  report_link?: string
}

export interface GenerateReportResponse {
  success: boolean
  message: string
  data: {
    id: number
    title: string
    created_at: string
    users_count: number
  }
}

export interface ListReportsResponse {
  success: boolean
  data: Report[]
}

