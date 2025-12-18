export interface LoginRequest {
  email: string
  password: string
}

export interface LoginResponse {
  success: boolean
  message: string
  data: {
    token: string
    token_type: string
    expires_in: number
    user: {
      id: number
      name: string
      email: string
    }
  }
}

export interface UserResponse {
  success: boolean
  data: {
    id: number
    name: string
    email: string
  }
}

