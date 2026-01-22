import api from './api'
import { Bank } from '../types'

const BANKS_ENDPOINT = '/banks'

export const bankService = {
  getAll: async (): Promise<Bank[]> => {
    const response = await api.get<Bank[]>(BANKS_ENDPOINT)
    return response.data
  },

  getById: async (id: number): Promise<Bank> => {
    const response = await api.get<Bank>(`${BANKS_ENDPOINT}/${id}`)
    return response.data
  },

  create: async (bankData: Omit<Bank, 'id'>): Promise<Bank> => {
    const response = await api.post<Bank>(BANKS_ENDPOINT, bankData)
    return response.data
  },

  update: async (id: number, bankData: Partial<Omit<Bank, 'id'>>): Promise<Bank> => {
    const response = await api.put<Bank>(`${BANKS_ENDPOINT}/${id}`, bankData)
    return response.data
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`${BANKS_ENDPOINT}/${id}`)
  }
}