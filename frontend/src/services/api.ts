import axios from 'axios'
import { authService } from './authService'

// Create axios instance with default config
const api = axios.create({
  baseURL: '/api/v1',
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor
api.interceptors.request.use(
  (config) => {
    // Add authentication token if available
    const token = authService.getToken()
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor
api.interceptors.response.use(
  (response) => {
    return response
  },
  (error) => {
    // Handle global errors here
    console.error('API Error:', error)
    
    // Handle 401 Unauthorized
    if (error.response?.status === 401) {
      authService.logout()
      // You might want to redirect to login page here
      window.location.href = '/login'
    }
    
    return Promise.reject(error)
  }
)

export default api