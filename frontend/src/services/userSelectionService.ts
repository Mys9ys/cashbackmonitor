import api from './api'
import { UserSelection, UserSelectionCreate, AvailableCategoriesResponse } from '../types'

const USER_SELECTIONS_ENDPOINT = '/user-selections'

export const userSelectionService = {
  getAll: async (
    userId?: string,
    cardId?: number,
    categoryId?: number,
    month?: number,
    year?: number
  ): Promise<UserSelection[]> => {
    const params = {
      user_id: userId,
      card_id: cardId,
      category_id: categoryId,
      month,
      year
    }
    const response = await api.get<UserSelection[]>(USER_SELECTIONS_ENDPOINT, { params })
    return response.data
  },

  getById: async (id: number): Promise<UserSelection> => {
    const response = await api.get<UserSelection>(`${USER_SELECTIONS_ENDPOINT}/${id}`)
    return response.data
  },

  create: async (selectionData: UserSelectionCreate): Promise<UserSelection> => {
    const response = await api.post<UserSelection>(USER_SELECTIONS_ENDPOINT, selectionData)
    return response.data
  },

  update: async (id: number, selectionData: Partial<UserSelectionCreate>): Promise<UserSelection> => {
    const response = await api.put<UserSelection>(`${USER_SELECTIONS_ENDPOINT}/${id}`, selectionData)
    return response.data
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`${USER_SELECTIONS_ENDPOINT}/${id}`)
  },

  getSummary: async (userId: string, year: number, month: number): Promise<any> => {
    const response = await api.get(`${USER_SELECTIONS_ENDPOINT}/user/${userId}/summary/${year}/${month}`)
    return response.data
  },

  getAvailableCategories: async (
    userId: string,
    cardId: number,
    year: number,
    month: number
  ): Promise<AvailableCategoriesResponse> => {
    const response = await api.get<AvailableCategoriesResponse>(
      `${USER_SELECTIONS_ENDPOINT}/available-categories/${userId}/${cardId}/${year}/${month}`
    )
    return response.data
  }
}