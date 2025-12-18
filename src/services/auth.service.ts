import { httpService } from './http.service'
import { JwtInterceptor } from '@/components/core/interceptors/jwt.interceptor'
import type { LoginRequest, LoginResponse, UserResponse } from '@/types/auth.types'

export class AuthService {
  async login(data: LoginRequest): Promise<LoginResponse> {
    const response = await httpService.request<LoginResponse>(
      '/api/login',
      {
        method: 'POST',
        body: JSON.stringify(data),
      },
      false,
    )

    if (response.success && response.data.token) {
      JwtInterceptor.setToken(response.data.token)
    }

    return response
  }

  async logout(): Promise<void> {
    try {
      await httpService.request('/api/logout', {
        method: 'POST',
      })
    } catch (error) {
      console.error('Error al cerrar sesión:', error)
    } finally {
      JwtInterceptor.removeToken()
    }
  }

  async getMe(): Promise<UserResponse> {
    return httpService.request<UserResponse>('/api/me', {
      method: 'GET',
    })
  }
}

export const authService = new AuthService()
