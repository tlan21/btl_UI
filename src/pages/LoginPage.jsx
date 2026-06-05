import { useState } from 'react'
import { useGoogleLogin } from '@react-oauth/google'
import { api } from '../api'
import { useAuth } from '../context/AuthContext'
import AuthLayout from './AuthLayout'
import Toast from '../components/Toast'

export default function LoginPage({ onNavigate }) {
  const { setTokens } = useAuth()
  const [form, setForm] = useState({ identifier: '', password: '' })
  const [showPw, setShowPw] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [toast, setToast] = useState(null)

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.identifier || !form.password) {
      setError('Vui lòng điền đầy đủ thông tin.')
      return
    }
    setError('')
    setLoading(true)
    const r = await api.login({
      username: form.identifier,
      password: form.password,
      metadata: { device_id: 'web-' + Math.random().toString(36).slice(2, 10) },
    })
    setLoading(false)
    const tokenData = r.data?.data
    if (r.ok && tokenData?.access_token) {
      setToast({ message: 'Đăng nhập thành công!', type: 'success' })
      setTimeout(() => {
        setTokens(tokenData)
        onNavigate('dashboard')
      }, 1000)
    } else {
      setError(r.data?.message || r.data?.error || 'Email hoặc mật khẩu không đúng.')
    }
  }

  const googleLogin = useGoogleLogin({
    onSuccess: async (resp) => {
      setLoading(true)
      const r = await api.loginOAuth({
        provider_name: 'google',
        provider_access_token: resp.access_token,
        provider_token_type: 'access_token',
        metadata: { device_id: 'web-' + Math.random().toString(36).slice(2, 10) },
      })
      setLoading(false)
      const tokenData = r.data?.data
      if (r.ok && tokenData?.access_token) {
        setToast({ message: 'Đăng nhập Google thành công!', type: 'success' })
        setTimeout(() => {
          setTokens(tokenData)
          onNavigate('dashboard')
        }, 1000)
      } else {
        setError(r.data?.message || 'Đăng nhập Google thất bại.')
      }
    },
    onError: () => setError('Đăng nhập Google thất bại.'),
    flow: 'implicit',
  })

  return (
    <>
    {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} duration={1200} />}
    <AuthLayout>
      <div className="auth-card">
        <h1 className="auth-heading">Đăng nhập</h1>
        <p className="auth-subheading">Chào mừng trở lại! Nhập thông tin để tiếp tục.</p>

        {error && (
          <div className="alert alert-error">
            <span>⚠️</span> {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email hoặc số điện thoại</label>
            <input
              type="text"
              placeholder="email@example.com"
              value={form.identifier}
              onChange={set('identifier')}
              autoFocus
            />
          </div>
          <div className="form-group">
            <label>
              Mật khẩu
              <span
                style={{ float: 'right', fontSize: 12, color: 'var(--primary)', cursor: 'pointer' }}
                onClick={() => onNavigate('forgot')}
              >
                Quên mật khẩu?
              </span>
            </label>
            <div className="input-wrapper">
              <input
                type={showPw ? 'text' : 'password'}
                placeholder="••••••••"
                value={form.password}
                onChange={set('password')}
              />
              <button type="button" className="input-toggle" onClick={() => setShowPw((v) => !v)}>
                {showPw ? '🙈' : '👁️'}
              </button>
            </div>
          </div>
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? <span className="spinner" /> : 'Đăng nhập'}
          </button>
        </form>

        <div className="divider">hoặc</div>

        <button className="btn-google" onClick={() => googleLogin()} disabled={loading}>
          <svg width="18" height="18" viewBox="0 0 18 18">
            <path fill="#4285F4" d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.874 2.684-6.615z"/>
            <path fill="#34A853" d="M9 18c2.43 0 4.467-.806 5.956-2.184l-2.908-2.258c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18z"/>
            <path fill="#FBBC05" d="M3.964 10.707A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.707V4.961H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.039l3.007-2.332z"/>
            <path fill="#EA4335" d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.961L3.964 6.293C4.672 4.166 6.656 3.58 9 3.58z"/>
          </svg>
          Tiếp tục với Google
        </button>

        <p className="auth-footer">
          Chưa có tài khoản?{' '}
          <a href="#" onClick={(e) => { e.preventDefault(); onNavigate('register') }}>
            Đăng ký ngay
          </a>
        </p>
      </div>
    </AuthLayout>
    </>
  )
}
