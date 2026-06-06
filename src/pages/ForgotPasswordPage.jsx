import { useState } from 'react'
import { api } from '../api'
import AuthLayout from './AuthLayout'

export default function ForgotPasswordPage({ onNavigate }) {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState(null) // null | 'success' | 'error'
  const [msg, setMsg] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!email.trim()) {
      setStatus('error')
      setMsg('Vui lòng nhập email.')
      return
    }
    setLoading(true)
    const r = await api.forgotPassword({ email })
    setLoading(false)
    if (r.ok) {
      const token = r.data?.data?.reset_token
      const userId = r.data?.data?.user_id
      if (token && userId) {
        onNavigate('reset-password', { resetToken: token, userId })
      } else {
        // Email không tồn tại — không tiết lộ, hiện thông báo trung tính
        setStatus('success')
        setMsg('Nếu email tồn tại trong hệ thống, bạn sẽ nhận được hướng dẫn đặt lại mật khẩu.')
      }
    } else {
      setStatus('error')
      setMsg(r.data?.message || 'Đã có lỗi xảy ra. Vui lòng thử lại.')
    }
  }

  return (
    <AuthLayout>
      <div className="auth-card">
        <h1 className="auth-heading">Quên mật khẩu</h1>
        <p className="auth-subheading">
          Nhập email đã đăng ký. Chúng tôi sẽ gửi link đặt lại mật khẩu.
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
              <label>Email</label>
              <input
                type="email"
                placeholder="email@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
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
