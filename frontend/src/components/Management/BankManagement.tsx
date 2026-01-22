import React, { useState, useEffect } from 'react'
import { Bank } from '../../types'
import { bankService } from '../../services/bankService'
import { BankUploadForm } from '../Upload'
import BankLogo from '../BankLogo'

const BankManagement: React.FC = () => {
  const [banks, setBanks] = useState<Bank[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [showAddForm, setShowAddForm] = useState(false)

  useEffect(() => {
    fetchBanks()
  }, [])

  const fetchBanks = async () => {
    try {
      setLoading(true)
      const data = await bankService.getAll()
      setBanks(data)
    } catch (err) {
      setError('Failed to fetch banks')
      console.error('Error fetching banks:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleAddBank = (newBank: Bank) => {
    setBanks([...banks, newBank])
    setShowAddForm(false)
  }

  const handleDeleteBank = async (id: number) => {
    if (!window.confirm('Are you sure you want to delete this bank?')) {
      return
    }
    
    try {
      await bankService.delete(id)
      setBanks(banks.filter(bank => bank.id !== id))
    } catch (err) {
      setError('Failed to delete bank')
      console.error('Error deleting bank:', err)
    }
  }

  if (loading) {
    return <div className="p-4 text-center">Loading banks...</div>
  }

  if (error) {
    return <div className="p-4 text-center text-red-500">{error}</div>
  }

  return (
    <div className="bank-management">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Bank Management</h2>
        <button
          onClick={() => setShowAddForm(true)}
          className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
        >
          Add New Bank
        </button>
      </div>

      {showAddForm && (
        <div className="mb-6 p-4 bg-white border border-gray-200 rounded-lg shadow-sm">
          <BankUploadForm 
            onSuccess={handleAddBank} 
            onCancel={() => setShowAddForm(false)} 
          />
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {banks.map((bank) => (
          <div key={bank.id} className="border border-gray-200 rounded-lg p-4 bg-white shadow-sm">
            <div className="flex flex-col items-center text-center">
              <BankLogo 
                logoUrl={bank.logo_url} 
                bankName={bank.name} 
                size="large" 
              />
              <h3 className="mt-3 font-medium text-gray-800">{bank.name}</h3>
              <div className="mt-4 flex space-x-2">
                <button
                  onClick={() => {/* Edit functionality */}}
                  className="px-3 py-1 bg-blue-100 text-blue-700 rounded-md hover:bg-blue-200 transition-colors"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDeleteBank(bank.id)}
                  className="px-3 py-1 bg-red-100 text-red-700 rounded-md hover:bg-red-200 transition-colors"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {banks.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          No banks found. Add a new bank to get started.
        </div>
      )}
    </div>
  )
}

export default BankManagement