import React from 'react'
import { UserSelectionForm } from '../components/Cashback'

const CashbackSelectionPage: React.FC = () => {
  // In a real app, this would come from authentication
  const userId = 'user-123'
  
  return (
    <div className="cashback-selection-page">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Cashback Selection</h1>
        <UserSelectionForm userId={userId} />
      </div>
    </div>
  )
}

export default CashbackSelectionPage