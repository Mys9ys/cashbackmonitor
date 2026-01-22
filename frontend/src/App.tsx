import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route, Link, Navigate } from 'react-router-dom'
import './App.css'
import { 
  Dashboard, 
  BankManagementPage, 
  CategoryManagementPage,
  CashbackSelectionPage,
  MyCashbacksPage,
  LoginPage,
  RegisterPage,
  ForgotPasswordPage
} from './pages'
import { authService } from './services/authService'
import { ProfileCard } from './components/Auth'

function App() {
  const [backendStatus, setBackendStatus] = useState('')
  const [user, setUser] = useState<ReturnType<typeof authService.getCurrentUser>>(null)

  useEffect(() => {
    // Check if backend is reachable
    fetch('/api/health')
      .then(response => response.json())
      .then(data => setBackendStatus(data.status))
      .catch(error => setBackendStatus('offline'))
    
    // Check authentication status
    const auth = authService.getCurrentUser()
    setUser(auth)
  }, [])

  const handleLogout = () => {
    authService.logout()
    setUser(null)
    // Redirect to login
    window.location.href = '/login'
  }

  return (
    <BrowserRouter>
      <div className="App">
        <header className="App-header">
          <div className="max-w-4xl mx-auto px-4 py-4 flex justify-between items-center">
            <h1 className="text-2xl font-bold">
              <Link to="/" className="text-white hover:text-gray-200 transition-colors">
                Cashback Monitor
              </Link>
            </h1>
            
            {user ? (
              <div className="flex items-center space-x-4">
                <ProfileCard onLogout={handleLogout} />
              </div>
            ) : (
              <nav>
                <Link 
                  to="/login" 
                  className="text-white hover:text-gray-200 transition-colors px-3"
                >
                  Sign In
                </Link>
                <Link 
                  to="/register" 
                  className="text-white hover:text-gray-200 transition-colors px-3"
                >
                  Register
                </Link>
              </nav>
            )}
          </div>
          <div className="bg-black bg-opacity-30 py-2">
            <p className="text-sm text-center text-white">Backend status: {backendStatus}</p>
          </div>
        </header>
        
        <main className="min-h-screen bg-gray-50">
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />
            
            {/* Protected routes */}
            <Route element={<ProtectedRoute /> as React.ReactElement}>
              <Route path="/" element={<Dashboard />} />
              <Route path="/bank-management" element={<BankManagementPage />} />
              <Route path="/category-management" element={<CategoryManagementPage />} />
              <Route path="/cashback-selection" element={<CashbackSelectionPage />} />
              <Route path="/my-cashbacks" element={<MyCashbacksPage />} />
            </Route>
            
            {/* Redirect all other routes to login */}
            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        </main>
        
        <footer className="bg-gray-800 text-white py-6">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <p>&copy; 2026 Cashback Monitor. All rights reserved.</p>
          </div>
        </footer>
      </div>
    </BrowserRouter>
  )
}

export default App