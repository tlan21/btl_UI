import { useState } from 'react'
import { api } from '../api'
import AuthLayout from './AuthLayout'
import Toast from '../components/Toast'

export default function RegisterPage({ onNavigate }) {
  const [form, setForm] = useState({ email: '', full_name: '', password: '', confirm: '' })
  const [showPw, setShowPw] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [toast, setToast] = useState(null)

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.email || !form.full_name || !form.password) {
      setError('Vui lòng điền đầy đủ thông tin.')
      return
    }
    if (form.password !== form.confirm) {
      setError('Mật khẩu xác nhận không khớp.')
      return
    }
    if (form.password.length < 8) {
      setError('Mật khẩu phải có ít nhất 8 ký tự.')
      return
    }
    setError('')
    setLoading(true)
    const r = await api.register({
      email: form.email,
      full_name: form.full_name,
      password: form.password,
      metadata: { device_id: 'web-' + Math.random().toString(36).slice(2, 10) },
    })
    setLoading(false)
    if (r.ok) {
      setToast({ message: 'Đăng ký thành công! Đang chuyển đến đăng nhập...', type: 'success' })
      setTimeout(() => onNavigate('login'), 2500)
    } else {
      setError(r.data?.message || r.data?.error || 'Đăng ký thất bại. Vui lòng thử lại.')
    }
  }

  return (
    <>
    <AuthLayout>
      <div className="auth-card">
        <h1 className="auth-heading">Tạo tài khoản</h1>
        <p className="auth-subheading">Đăng ký để bắt đầu sử dụng dịch vụ.</p>

        {error && (
          <div className="alert alert-error">
            <span>⚠️</span> {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              placeholder="email@example.com"
              value={form.email}
              onChange={set('email')}
              autoFocus
            />
          </div>
          <div className="form-group">
            <label>Họ và tên</label>
            <input
              type="text"
              placeholder="Nguyễn Văn A"
              value={form.full_name}
              onChange={set('full_name')}
            />
          </div>
          <div className="form-group">
            <label>Mật khẩu</label>
            <div className="input-wrapper">
              <input
                type={showPw ? 'text' : 'password'}
                placeholder="Tối thiểu 8 ký tự"
                value={form.password}
                onChange={set('password')}
              />
              <button type="button" className="input-toggle" onClick={() => setShowPw((v) => !v)}>
                {showPw ? '🙈' : '👁️'}
              </button>
            </div>
          </div>
          <div className="form-group">
            <label>Xác nhận mật khẩu</label>
            <input
              type={showPw ? 'text' : 'password'}
              placeholder="Nhập lại mật khẩu"
              value={form.confirm}
              onChange={set('confirm')}
            />
          </div>
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? <span className="spinner" /> : 'Đăng ký'}
          </button>
        </form>

        <p className="auth-footer">
          Đã có tài khoản?{' '}
          <a href="#" onClick={(e) => { e.preventDefault(); onNavigate('login') }}>
            Đăng nhập
          </a>
        </p>
      </div>
    </AuthLayout>
    {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} duration={2500} />}
    </>
  )
}
