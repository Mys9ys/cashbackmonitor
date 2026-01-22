import React, { useState, useEffect } from 'react'
import { Bank } from '../types'
import { bankService } from '../services/bankService'
import BankLogo from './BankLogo'

interface BankSelectorProps {
  selectedBankId: number | null;
  onSelectBank: (bankId: number | null) => void;
  disabled?: boolean;
}

const BankSelector: React.FC<BankSelectorProps> = ({ selectedBankId, onSelectBank, disabled = false }) => {
  const [banks, setBanks] = useState<Bank[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchBanks = async () => {
      try {
        const data = await bankService.getAll()
        setBanks(data)
      } catch (err) {
        setError('Failed to fetch banks')
        console.error('Error fetching banks:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchBanks()
  }, [])

  const handleBankSelect = (bankId: number) => {
    onSelectBank(bankId === selectedBankId ? null : bankId)
  }

  if (loading) {
    return <div className="p-4 text-center">Loading banks...</div>
  }

  if (error) {
    return <div className="p-4 text-center text-red-500">{error}</div>
  }

  return (
    <div className="bank-selector">
      <h3 className="text-lg font-medium mb-3">Select Bank</h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {banks.map((bank) => (
          <div
            key={bank.id}
            onClick={() => !disabled && handleBankSelect(bank.id)}
            className={`cursor-pointer p-4 border-2 rounded-lg transition-all duration-200 text-center
              ${selectedBankId === bank.id 
                ? 'border-blue-500 bg-blue-50 shadow-md' 
                : 'border-gray-200 hover:border-gray-300 hover:shadow-sm'}
              ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            <BankLogo 
              logoUrl={bank.logo_url} 
              bankName={bank.name} 
              size="large" 
            />
            <p className="mt-2 text-sm font-medium text-gray-700">{bank.name}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default BankSelector