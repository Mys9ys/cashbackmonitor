import React, { useState } from 'react'
import { Bank } from '../../types'
import ImageUpload from './ImageUpload'

interface BankUploadFormProps {
  onSuccess: (bank: Bank) => void;
  onCancel: () => void;
}

const BankUploadForm: React.FC<BankUploadFormProps> = ({ onSuccess, onCancel }) => {
  const [name, setName] = useState('')
  const [file, setFile] = useState<File | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!name.trim()) {
      setError('Bank name is required')
      return
    }
    
    if (!file) {
      setError('Please select a logo image')
      return
    }
    
    setLoading(true)
    setError(null)
    
    try {
      // In a real app, this would be a multipart form submission
      // For now, we'll simulate the creation
      const formData = new FormData()
      formData.append('name', name)
      formData.append('logo', file)
      
      // This would be replaced with actual API call
      // const response = await api.post('/banks', formData)
      
      // Simulate successful creation
      const newBank: Bank = {
        id: Date.now(),
        name: name,
        logo_url: URL.createObjectURL(file),
        is_active: true
      }
      
      onSuccess(newBank)
    } catch (err) {
      setError('Failed to create bank')
      console.error('Error creating bank:', err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h3 className="text-lg font-medium">Add New Bank</h3>
      
      {error && (
        <div className="p-3 bg-red-50 text-red-700 rounded-md text-sm">
          {error}
        </div>
      )}
      
      <div>
        <label htmlFor="bank-name" className="block text-sm font-medium text-gray-700 mb-1">
          Bank Name
        </label>
        <input
          type="text"
          id="bank-name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Enter bank name"
        />
      </div>
      
      <ImageUpload 
        onUpload={setFile} 
        label="Bank Logo" 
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
          {loading ? 'Creating...' : 'Create Bank'}
        </button>
      </div>
    </form>
  )
}

export default BankUploadForm