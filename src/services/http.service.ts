import { JwtInterceptor } from '@/components/core/interceptors/jwt.interceptor'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'

export class HttpService {
  private baseUrl: string

  constructor() {
    this.baseUrl = API_BASE_URL
  }

  async request<T>(
    endpoint: string,
    options: RequestInit = {},
    requireAuth: boolean = true
  ): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`

    let config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        ...options.headers,
      },
      ...options,
    }

    if (requireAuth) {
      config = JwtInterceptor.requestInterceptor(config)
    }

    try {
      const response = await fetch(url, config)

      await JwtInterceptor.responseInterceptor(response)

      if (!response.ok) {
        const error = await response.json().catch(() => ({
          message: `Error ${response.status}: ${response.statusText}`,
        }))
        throw new Error(error.message || 'Error en la petición')
      }

      if (response.headers.get('content-type')?.includes('spreadsheet')) {
        return response.blob() as unknown as T
      }

      return await response.json()
    } catch (error) {
      console.error('Error en petición API:', error)
      throw error
    }
  }
}

export const httpService = new HttpService()

