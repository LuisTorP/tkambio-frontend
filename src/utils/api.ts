export * from '@/types'
export * from '@/services/auth.service'
export * from '@/services/report.service'

import { authService } from '@/services/auth.service'
import { reportService } from '@/services/report.service'

export const apiService = {
  ...authService,
  ...reportService,
}
