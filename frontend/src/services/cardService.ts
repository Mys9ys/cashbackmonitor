import api from './api'
import { Card } from '../types'

const CARDS_ENDPOINT = '/cards'

export const cardService = {
  getAll: async (bankId?: number): Promise<Card[]> => {
    const params = bankId ? { bank_id: bankId } : {}
    const response = await api.get<Card[]>(CARDS_ENDPOINT, { params })
    return response.data
  },

  getById: async (id: number): Promise<Card> => {
    const response = await api.get<Card>(`${CARDS_ENDPOINT}/${id}`)
    return response.data
  },

  create: async (cardData: Omit<Card, 'id'>): Promise<Card> => {
    const response = await api.post<Card>(CARDS_ENDPOINT, cardData)
    return response.data
  },

  update: async (id: number, cardData: Partial<Omit<Card, 'id'>>): Promise<Card> => {
    const response = await api.put<Card>(`${CARDS_ENDPOINT}/${id}`, cardData)
    return response.data
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`${CARDS_ENDPOINT}/${id}`)
  }
}