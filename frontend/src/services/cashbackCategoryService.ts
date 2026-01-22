import api from './api'
import { CashbackCategory } from '../types'

const CATEGORIES_ENDPOINT = '/cashback-categories'

export const cashbackCategoryService = {
  getAll: async (): Promise<CashbackCategory[]> => {
    const response = await api.get<CashbackCategory[]>(CATEGORIES_ENDPOINT)
    return response.data
  },

  getById: async (id: number): Promise<CashbackCategory> => {
    const response = await api.get<CashbackCategory>(`${CATEGORIES_ENDPOINT}/${id}`)
    return response.data
  },

  create: async (categoryData: Omit<CashbackCategory, 'id'>): Promise<CashbackCategory> => {
    const response = await api.post<CashbackCategory>(CATEGORIES_ENDPOINT, categoryData)
    return response.data
  },

  update: async (id: number, categoryData: Partial<Omit<CashbackCategory, 'id'>>): Promise<CashbackCategory> => {
    const response = await api.put<CashbackCategory>(`${CATEGORIES_ENDPOINT}/${id}`, categoryData)
    return response.data
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`${CATEGORIES_ENDPOINT}/${id}`)
  }
}