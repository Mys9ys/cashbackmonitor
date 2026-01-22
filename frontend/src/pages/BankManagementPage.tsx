import React from 'react'
import { BankManagement } from '../components/Management'

const BankManagementPage: React.FC = () => {
  return (
    <div className="bank-management-page">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <BankManagement />
      </div>
    </div>
  )
}

export default BankManagementPage