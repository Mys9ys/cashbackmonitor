import React, { useState, useEffect } from 'react'
import { CashbackCategory } from '../../types'
import { cashbackCategoryService } from '../../services/cashbackCategoryService'
import { CategoryUploadForm } from '../Upload'
import CategoryIcon from '../CategoryIcon'

const CategoryManagement: React.FC = () => {
  const [categories, setCategories] = useState<CashbackCategory[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [showAddForm, setShowAddForm] = useState(false)

  useEffect(() => {
    fetchCategories()
  }, [])

  const fetchCategories = async () => {
    try {
      setLoading(true)
      const data = await cashbackCategoryService.getAll()
      setCategories(data)
    } catch (err) {
      setError('Failed to fetch categories')
      console.error('Error fetching categories:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleAddCategory = (newCategory: CashbackCategory) => {
    setCategories([...categories, newCategory])
    setShowAddForm(false)
  }

  const handleDeleteCategory = async (id: number) => {
    if (!window.confirm('Are you sure you want to delete this category?')) {
      return
    }
    
    try {
      await cashbackCategoryService.delete(id)
      setCategories(categories.filter(category => category.id !== id))
    } catch (err) {
      setError('Failed to delete category')
      console.error('Error deleting category:', err)
    }
  }

  if (loading) {
    return <div className="p-4 text-center">Loading categories...</div>
  }

  if (error) {
    return <div className="p-4 text-center text-red-500">{error}</div>
  }

  return (
    <div className="category-management">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Category Management</h2>
        <button
          onClick={() => setShowAddForm(true)}
          className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
        >
          Add New Category
        </button>
      </div>

      {showAddForm && (
        <div className="mb-6 p-4 bg-white border border-gray-200 rounded-lg shadow-sm">
          <CategoryUploadForm 
            onSuccess={handleAddCategory} 
            onCancel={() => setShowAddForm(false)} 
          />
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {categories.map((category) => (
          <div key={category.id} className="border border-gray-200 rounded-lg p-4 bg-white shadow-sm">
            <div className="flex flex-col items-center text-center">
              <CategoryIcon 
                iconUrl={category.icon_url} 
                categoryName={category.name} 
                size="large" 
              />
              <h3 className="mt-3 font-medium text-gray-800">{category.name}</h3>
              {category.description && (
                <p className="mt-2 text-sm text-gray-600">{category.description}</p>
              )}
              <div className="mt-4 flex space-x-2">
                <button
                  onClick={() => {/* Edit functionality */}}
                  className="px-3 py-1 bg-blue-100 text-blue-700 rounded-md hover:bg-blue-200 transition-colors"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDeleteCategory(category.id)}
                  className="px-3 py-1 bg-red-100 text-red-700 rounded-md hover:bg-red-200 transition-colors"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {categories.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          No categories found. Add a new category to get started.
        </div>
      )}
    </div>
  )
}

export default CategoryManagement