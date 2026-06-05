import { useState } from 'react'
import { api } from '../api'
import AuthLayout from './AuthLayout'

export default function ForgotPasswordPage({ onNavigate }) {
  const [identifier, setIdentifier] = useState('')
  const [status, setStatus] = useState(null) // null | 'success' | 'error'
  const [msg, setMsg] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!identifier.trim()) {
      setStatus('error')
      setMsg('Vui lòng nhập email hoặc số điện thoại.')
      return
    }
    setLoading(true)
    const r = await api.forgotPassword({ identifier })
    setLoading(false)
    if (r.ok) {
      setStatus('success')
      setMsg('Yêu cầu đặt lại mật khẩu đã được gửi. Vui lòng kiểm tra email hoặc SMS.')
    } else {
      setStatus('error')
      setMsg(r.data?.message || r.data?.error || 'Không tìm thấy tài khoản với thông tin này.')
    }
  }

  return (
    <AuthLayout>
      <div className="auth-card">
        <h1 className="auth-heading">Quên mật khẩu</h1>
        <p className="auth-subheading">
          Nhập email hoặc số điện thoại đã đăng ký. Chúng tôi sẽ gửi link đặt lại mật khẩu.
        </p>

        {status === 'error' && (
          <div className="alert alert-error"><span>⚠️</span> {msg}</div>
        )}
        {status === 'success' && (
          <div className="alert alert-success"><span>✅</span> {msg}</div>
        )}

        {status !== 'success' && (
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Email hoặc số điện thoại</label>
              <input
                type="text"
                placeholder="email@example.com hoặc 0987654321"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                autoFocus
              />
            </div>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? <span className="spinner" /> : 'Gửi yêu cầu'}
            </button>
          </form>
        )}

        <p className="auth-footer" style={{ marginTop: 20 }}>
          <a href="#" onClick={(e) => { e.preventDefault(); onNavigate('login') }}>
            ← Quay lại đăng nhập
          </a>
        </p>
      </div>
    </AuthLayout>
  )
}
