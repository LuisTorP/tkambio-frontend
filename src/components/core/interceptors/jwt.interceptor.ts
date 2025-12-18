const TOKEN_KEY = 'jwt_token'

export interface JwtPayload {
  sub: number
  iat: number
  exp: number
  [key: string]: unknown
}

export class JwtInterceptor {
  static getToken(): string | null {
    if (typeof window === 'undefined') return null
    return localStorage.getItem(TOKEN_KEY)
  }

  static setToken(token: string): void {
    if (typeof window === 'undefined') return
    localStorage.setItem(TOKEN_KEY, token)
  }

  static removeToken(): void {
    if (typeof window === 'undefined') return
    localStorage.removeItem(TOKEN_KEY)
  }

  static requestInterceptor(config: RequestInit): RequestInit {
    const token = this.getToken()

    if (token) {
      const headers = new Headers(config.headers)
      headers.set('Authorization', `Bearer ${token}`)
      return {
        ...config,
        headers,
      }
    }

    return config
  }

  static async responseInterceptor(response: Response): Promise<Response> {
    if (response.status === 401) {
      this.removeToken()
      if (typeof window !== 'undefined') {
        window.location.href = '/login'
      }
    }

    return response
  }

  static hasToken(): boolean {
    return this.getToken() !== null
  }

  static decodeToken(token: string): JwtPayload | null {
    try {
      const parts = token.split('.')
      const base64Url = parts[1]

      if (!base64Url) {
        return null
      }

      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/')
      const jsonPayload = decodeURIComponent(
        atob(base64)
          .split('')
          .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
          .join(''),
      )
      return JSON.parse(jsonPayload) as JwtPayload
    } catch (error) {
      console.error('Error al decodificar token:', error)
      return null
    }
  }

  static isTokenExpired(): boolean {
    const token = this.getToken()
    if (!token) return true

    const decoded = this.decodeToken(token)
    if (!decoded || !decoded.exp) return true

    const currentTime = Math.floor(Date.now() / 1000)
    return decoded.exp < currentTime
  }
}
