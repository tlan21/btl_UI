import { useEffect } from 'react'
import { AuthProvider, useAuth } from './context/AuthContext'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import ForgotPasswordPage from './pages/ForgotPasswordPage'
import DashboardPage from './pages/DashboardPage'

function AppInner() {
  const { auth, page, setPage } = useAuth()

  useEffect(() => {
    if (auth.accessToken && (page === 'login' || page === 'register' || page === 'forgot')) {
      setPage('dashboard')
    }
    if (!auth.accessToken && page === 'dashboard') {
      setPage('login')
    }
  }, [auth.accessToken, page, setPage])

  const current = page || (auth.accessToken ? 'dashboard' : 'login')

  if (current === 'dashboard' && auth.accessToken) {
    return <DashboardPage onNavigate={setPage} />
  }
  if (current === 'register') {
    return <RegisterPage onNavigate={setPage} />
  }
  if (current === 'forgot') {
    return <ForgotPasswordPage onNavigate={setPage} />
  }
  return <LoginPage onNavigate={setPage} />
}

export default function App() {
  return (
    <AuthProvider>
      <AppInner />
    </AuthProvider>
  )
}
