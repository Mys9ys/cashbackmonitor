import React from 'react'
import { CategoryManagement } from '../components/Management'

const CategoryManagementPage: React.FC = () => {
  return (
    <div className="category-management-page">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <CategoryManagement />
      </div>
    </div>
  )
}

export default CategoryManagementPage