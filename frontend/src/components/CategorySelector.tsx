import React, { useState, useEffect } from 'react'
import { CashbackCategory } from '../types'
import { cashbackCategoryService } from '../services/cashbackCategoryService'
import CategoryIcon from './CategoryIcon'

interface CategorySelectorProps {
  selectedCategoryId: number | null;
  onSelectCategory: (categoryId: number | null) => void;
  disabled?: boolean;
  availableCategories?: CashbackCategory[];
  usedCategories?: Array<{
    categoryId: number;
    categoryName: string;
    cardName: string;
    bankName: string;
    bankLogoUrl: string | null;
  }>;
}

const CategorySelector: React.FC<CategorySelectorProps> = ({ 
  selectedCategoryId, 
  onSelectCategory, 
  disabled = false,
  availableCategories,
  usedCategories
}) => {
  const [categories, setCategories] = useState<CashbackCategory[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (availableCategories) {
      setCategories(availableCategories);
      setLoading(false);
    } else {
      const fetchCategories = async () => {
        try {
          const data = await cashbackCategoryService.getAll()
          setCategories(data)
        } catch (err) {
          setError('Failed to fetch categories')
          console.error('Error fetching categories:', err)
        } finally {
          setLoading(false)
        }
      }

      fetchCategories()
    }
  }, [availableCategories])

  const handleCategorySelect = (categoryId: number) => {
    onSelectCategory(categoryId === selectedCategoryId ? null : categoryId)
  }

  if (loading) {
    return <div className="p-4 text-center">Loading categories...</div>
  }

  if (error) {
    return <div className="p-4 text-center text-red-500">{error}</div>
  }

  return (
    <div className="category-selector">
      <h3 className="text-lg font-medium mb-3">Select Cashback Category</h3>
      
      {/* Used categories indication */}
      {usedCategories && usedCategories.length > 0 && (
        <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded-md">
          <p className="text-sm text-yellow-800 mb-2">Categories already selected for other cards from the same bank:</p>
          <div className="flex flex-wrap gap-2">
            {usedCategories.map((usedCat) => (
              <div key={usedCat.categoryId} className="flex items-center bg-yellow-100 rounded px-2 py-1 text-xs">
                <CategoryIcon 
                  iconUrl={null} 
                  categoryName={usedCat.categoryName} 
                  size="small" 
                  className="mr-1" 
                />
                <span className="font-medium">{usedCat.categoryName}</span>
                <span className="text-yellow-600 ml-1">({usedCat.bankName})</span>
              </div>
            ))}
          </div>
        </div>
      )}
      
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {categories.map((category) => {
          const isUsed = usedCategories?.some(uc => uc.categoryId === category.id);
          const isSelected = selectedCategoryId === category.id;
          
          return (
            <div
              key={category.id}
              onClick={() => !disabled && !isUsed && handleCategorySelect(category.id)}
              className={`cursor-pointer p-4 border-2 rounded-lg transition-all duration-200 text-center relative
                ${isSelected 
                  ? 'border-blue-500 bg-blue-50 shadow-md' 
                  : isUsed 
                    ? 'border-gray-300 bg-gray-50 cursor-not-allowed' 
                    : 'border-gray-200 hover:border-gray-300 hover:shadow-sm'}
                ${disabled ? 'opacity-50' : ''}`}
            >
              {/* Used category indicator */}
              {isUsed && (
                <div className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center font-bold z-10">
                  💳
                </div>
              )}
              
              <CategoryIcon 
                logoUrl={category.icon_url} 
                categoryName={category.name} 
                size="large" 
              />
              <p className="mt-2 text-sm font-medium text-gray-700">{category.name}</p>
              {isUsed && (
                <p className="text-xs text-gray-500 mt-1">Used</p>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default CategorySelector