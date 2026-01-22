import React from 'react'
import { useNavigate } from 'react-router-dom'
import { LoginForm } from '../../components/Auth'

const LoginPage: React.FC = () => {
  const navigate = useNavigate()

  const handleSuccess = () => {
    navigate('/')
  }

  return (
    <div className="auth-page min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h1 className="text-center text-3xl font-extrabold text-gray-800">
            Cashback Monitor
          </h1>
          <p className="mt-2 text-center text-sm text-gray-600">
            Sign in to your account
          </p>
        </div>
        <LoginForm onSuccess={handleSuccess} />
      </div>
    </div>
  )
}

export default LoginPage