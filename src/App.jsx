import { useEffect } from 'react'
import { AuthProvider, useAuth } from './context/AuthContext'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import ForgotPasswordPage from './pages/ForgotPasswordPage'
import ResetPasswordPage from './pages/ResetPasswordPage'
import DashboardPage from './pages/DashboardPage'

function AppInner() {
  const { auth, page, navigate, pageData } = useAuth()

  useEffect(() => {
    if (auth.accessToken && (page === 'login' || page === 'register' || page === 'forgot')) {
      navigate('dashboard')
    }
    if (!auth.accessToken && page === 'dashboard') {
      navigate('login')
    }
  }, [auth.accessToken, page, navigate])

  const current = page || (auth.accessToken ? 'dashboard' : 'login')

  if (current === 'dashboard' && auth.accessToken) {
    return <DashboardPage onNavigate={navigate} />
  }
  if (current === 'register') {
    return <RegisterPage onNavigate={navigate} />
  }
  if (current === 'forgot') {
    return <ForgotPasswordPage onNavigate={navigate} />
  }
  if (current === 'reset-password') {
    return (
      <ResetPasswordPage
        onNavigate={navigate}
        resetToken={pageData?.resetToken}
        userId={pageData?.userId}
      />
    )
  }
  return <LoginPage onNavigate={navigate} />
}

export default function App() {
  return (
    <AuthProvider>
      <AppInner />
    </AuthProvider>
  )
}
