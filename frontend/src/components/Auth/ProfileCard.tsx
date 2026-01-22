import React from 'react'
import { authService } from '../../services/authService'

interface ProfileCardProps {
  onLogout: () => void;
}

const ProfileCard: React.FC<ProfileCardProps> = ({ onLogout }) => {
  const auth = authService.getCurrentUser()
  
  if (!auth) return null
  
  return (
    <div className="profile-card bg-white rounded-lg shadow-sm border border-gray-200 p-4">
      <div className="flex items-center">
        <img 
          src={auth.user.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${auth.user.name}`} 
          alt={auth.user.name}
          className="w-12 h-12 rounded-full object-cover border-2 border-gray-200"
        />
        <div className="ml-4">
          <h3 className="font-medium text-gray-800">{auth.user.name}</h3>
          <p className="text-sm text-gray-600">{auth.user.email}</p>
        </div>
      </div>
      
      <button
        onClick={onLogout}
        className="mt-4 w-full px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
      >
        Sign Out
      </button>
    </div>
  )
}

export default ProfileCard