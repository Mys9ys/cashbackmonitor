import api from './api'
import { LoginCredentials, RegisterData, AuthResponse } from '../types/auth'

const AUTH_ENDPOINT = '/auth'

export const authService = {
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    // In a real app, this would be an API call
    // const response = await api.post<AuthResponse>(`${AUTH_ENDPOINT}/login`, credentials)
    // return response.data
    
    // For demo purposes, simulate login
    return new Promise((resolve) => {
      setTimeout(() => {
        const mockUser = {
          id: 'user-123',
          email: credentials.email,
          name: credentials.email.split('@')[0],
          avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${credentials.email.split('@')[0]}`
        }
        const mockResponse: AuthResponse = {
          user: mockUser,
          token: 'mock-jwt-token',
          expiresIn: 3600
        }
        // Save to localStorage
        localStorage.setItem('auth', JSON.stringify(mockResponse))
        resolve(mockResponse)
      }, 500)
    })
  },

  register: async (data: RegisterData): Promise<AuthResponse> => {
    // In a real app, this would be an API call
    // const response = await api.post<AuthResponse>(`${AUTH_ENDPOINT}/register`, data)
    // return response.data
    
    // For demo purposes, simulate registration
    return new Promise((resolve) => {
      setTimeout(() => {
        const mockUser = {
          id: `user-${Date.now()}`,
          email: data.email,
          name: data.name,
          avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${data.name}`
        }
        const mockResponse: AuthResponse = {
          user: mockUser,
          token: 'mock-jwt-token',
          expiresIn: 3600
        }
        // Save to localStorage
        localStorage.setItem('auth', JSON.stringify(mockResponse))
        resolve(mockResponse)
      }, 500)
    })
  },

  logout: (): void => {
    localStorage.removeItem('auth')
  },

  getCurrentUser: (): AuthResponse | null => {
    const auth = localStorage.getItem('auth')
    if (!auth) return null
    try {
      return JSON.parse(auth)
    } catch (e) {
      return null
    }
  },

  isAuthenticated: (): boolean => {
    return !!localStorage.getItem('auth')
  },

  getToken: (): string | null => {
    const auth = localStorage.getItem('auth')
    if (!auth) return null
    try {
      const authObj = JSON.parse(auth)
      return authObj.token
    } catch (e) {
      return null
    }
  }
}