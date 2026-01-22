import React from 'react'
import { UserSelectionSummary } from '../components/Cashback'

const MyCashbacksPage: React.FC = () => {
  // In a real app, this would come from authentication
  const userId = 'user-123'
  
  return (
    <div className="my-cashbacks-page">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">My Cashbacks</h1>
        <UserSelectionSummary userId={userId} />
      </div>
    </div>
  )
}

export default MyCashbacksPage