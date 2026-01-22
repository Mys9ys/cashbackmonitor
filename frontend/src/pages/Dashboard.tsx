import React from 'react'
import { Link } from 'react-router-dom'

const Dashboard: React.FC = () => {
  return (
    <div className="dashboard">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Cashback Monitor</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link 
            to="/bank-management"
            className="block p-6 bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow"
          >
            <h2 className="text-xl font-semibold text-gray-800 mb-2">Bank Management</h2>
            <p className="text-gray-600">Add, edit, and manage banks with their logos</p>
          </Link>
          
          <Link 
            to="/category-management"
            className="block p-6 bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow"
          >
            <h2 className="text-xl font-semibold text-gray-800 mb-2">Category Management</h2>
            <p className="text-gray-600">Add, edit, and manage cashback categories with icons</p>
          </Link>
          
          <Link 
            to="/cashback-selection"
            className="block p-6 bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow"
          >
            <h2 className="text-xl font-semibold text-gray-800 mb-2">Cashback Selection</h2>
            <p className="text-gray-600">Select cashback categories for your cards</p>
          </Link>
          
          <Link 
            to="/my-cashbacks"
            className="block p-6 bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow"
          >
            <h2 className="text-xl font-semibold text-gray-800 mb-2">My Cashbacks</h2>
            <p className="text-gray-600">View your current and past cashback selections</p>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Dashboard