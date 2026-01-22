import React, { useState } from 'react'
import { CashbackCategory } from '../../types'
import ImageUpload from './ImageUpload'

interface CategoryUploadFormProps {
  onSuccess: (category: CashbackCategory) => void;
  onCancel: () => void;
}

const CategoryUploadForm: React.FC<CategoryUploadFormProps> = ({ onSuccess, onCancel }) => {
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [file, setFile] = useState<File | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!name.trim()) {
      setError('Category name is required')
      return
    }
    
    setLoading(true)
    setError(null)
    
    try {
      // In a real app, this would be a multipart form submission
      // For now, we'll simulate the creation
      const formData = new FormData()
      formData.append('name', name)
      if (description) formData.append('description', description)
      if (file) formData.append('icon', file)
      
      // This would be replaced with actual API call
      // const response = await api.post('/cashback-categories', formData)
      
      // Simulate successful creation
      const newCategory: CashbackCategory = {
        id: Date.now(),
        name: name,
        description: description || null,
        icon_url: file ? URL.createObjectURL(file) : null,
        is_active: true
      }
      
      onSuccess(newCategory)
    } catch (err) {
      setError('Failed to create category')
      console.error('Error creating category:', err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h3 className="text-lg font-medium">Add New Cashback Category</h3>
      
      {error && (
        <div className="p-3 bg-red-50 text-red-700 rounded-md text-sm">
          {error}
        </div>
      )}
      
      <div>
        <label htmlFor="category-name" className="block text-sm font-medium text-gray-700 mb-1">
          Category Name
        </label>
        <input
          type="text"
          id="category-name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Enter category name"
        />
      </div>
      
      <div>
        <label htmlFor="category-description" className="block text-sm font-medium text-gray-700 mb-1">
          Description (optional)
        </label>
        <textarea
          id="category-description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={3}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Enter category description"
        />
      </div>
      
      <ImageUpload 
        onUpload={setFile} 
        label="Category Icon" 
        accept="image/*"
      />
      
      <div className="flex justify-end space-x-3 pt-4">
        <button
          type="button"
          onClick={onCancel}
          disabled={loading}
          className="px-4 py-2 text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors disabled:opacity-50"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={loading}
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors disabled:opacity-50"
        >
          {loading ? 'Creating...' : 'Create Category'}
        </button>
      </div>
    </form>
  )
}

export default CategoryUploadForm