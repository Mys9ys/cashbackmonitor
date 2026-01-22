import React, { useState, useEffect } from 'react'
import { Bank } from '../../types'
import { cardService, userSelectionService } from '../../services'
import BankSelector from '../BankSelector'
import CardSelector from '../CardSelector'
import CategorySelector from '../CategorySelector'
import MonthYearSelector from './MonthYearSelector'

interface UserSelectionFormProps {
  userId: string;
}

const UserSelectionForm: React.FC<UserSelectionFormProps> = ({ userId }) => {
  const [selectedBankId, setSelectedBankId] = useState<number | null>(null)
  const [selectedCardId, setSelectedCardId] = useState<number | null>(null)
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(null)
  const [year, setYear] = useState(new Date().getFullYear())
  const [month, setMonth] = useState(new Date().getMonth() + 1)
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [availableCategories, setAvailableCategories] = useState<any>(null)

  // Reset card and category when bank changes
  useEffect(() => {
    setSelectedCardId(null)
    setSelectedCategoryId(null)
    setAvailableCategories(null)
  }, [selectedBankId])

  // Reset category when card changes
  useEffect(() => {
    setSelectedCategoryId(null)
    setAvailableCategories(null)
  }, [selectedCardId])

  // Fetch available categories when card and month/year are selected
  useEffect(() => {
    const fetchAvailableCategories = async () => {
      if (selectedCardId && month && year) {
        try {
          const data = await userSelectionService.getAvailableCategories(
            userId,
            selectedCardId,
            year,
            month
          )
          setAvailableCategories(data)
        } catch (err) {
          console.error('Error fetching available categories:', err)
        }
      }
    }

    fetchAvailableCategories()
  }, [selectedCardId, userId, month, year])

  
  const handleMonthYearChange = (selectedYear: number, selectedMonth: number) => {
    setYear(selectedYear)
    setMonth(selectedMonth)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!selectedCardId || !selectedCategoryId || !month || !year) {
      setError('Please select all required fields')
      return
    }
    
    setLoading(true)
    setError(null)
    setSuccess(null)
    
    try {
      const selectionData = {
        user_id: userId,
        card_id: selectedCardId,
        category_id: selectedCategoryId,
        month: month,
        year: year
      }
      
      await userSelectionService.create(selectionData)
      
      setSuccess('Cashback category selected successfully!')
      // Reset form
      setSelectedCategoryId(null)
      // Refresh available categories
      if (selectedCardId) {
        const data = await userSelectionService.getAvailableCategories(
          userId,
          selectedCardId,
          year,
          month
        )
        setAvailableCategories(data)
      }
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Failed to select cashback category')
      console.error('Error selecting cashback category:', err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="user-selection-form">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Select Cashback Category</h2>
      
      {success && (
        <div className="mb-4 p-3 bg-green-50 text-green-700 rounded-md text-sm">
          {success}
        </div>
      )}
      
      {error && (
        <div className="mb-4 p-3 bg-red-50 text-red-700 rounded-md text-sm">
          {error}
        </div>
      )}
      
      <form onSubmit={handleSubmit}>
        <MonthYearSelector 
          onSelectionChange={handleMonthYearChange}
          initialYear={year}
          initialMonth={month}
        />
        
        <BankSelector 
          selectedBankId={selectedBankId}
          onSelectBank={setSelectedBankId}
        />
        
        {selectedBankId && (
          <CardSelector 
            selectedCardId={selectedCardId}
            onSelectCard={setSelectedCardId}
            bankId={selectedBankId}
          />
        )}
        
        {selectedCardId && availableCategories && (
          <CategorySelector 
            selectedCategoryId={selectedCategoryId}
            onSelectCategory={setSelectedCategoryId}
            availableCategories={availableCategories.categories.map((cat: any) => ({
              id: cat.id,
              name: cat.name,
              description: cat.description,
              icon_url: cat.icon_url,
              is_active: true
            }))}
            usedCategories={availableCategories.used_categories_info.map((info: any) => ({
              categoryId: info.category_id,
              categoryName: info.category_name,
              cardName: info.card_name,
              bankName: info.bank_name,
              bankLogoUrl: info.bank_logo_url
            }))}
          />
        )}
        
        <button
          type="submit"
          disabled={!selectedCardId || !selectedCategoryId || loading}
          className="mt-6 px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? 'Saving...' : 'Save Selection'}
        </button>
      </form>
    </div>
  )
}

export default UserSelectionForm