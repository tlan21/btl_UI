import { useState, useEffect, useRef } from 'react'
import { api } from '../api'
import { useAuth } from '../context/AuthContext'
import Toast from '../components/Toast'

function getInitials(name, email) {
  if (name && name.trim()) {
    const parts = name.trim().split(' ')
    return parts.length >= 2
      ? (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
      : parts[0].slice(0, 2).toUpperCase()
  }
  if (email) return email.slice(0, 2).toUpperCase()
  return '?'
}

export default function DashboardPage({ onNavigate }) {
  const { auth, clearAuth } = useAuth()
  const [profile, setProfile] = useState(null)
  const [form, setForm] = useState({ email: '', full_name: '', address: '' })
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState(null)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const dropdownRef = useRef(null)

  useEffect(() => {
    if (!auth.accessToken) return
    api.getProfile(auth.accessToken).then((r) => {
      if (r.ok && r.data?.data) {
        const d = r.data.data
        setProfile(d)
        setForm({ email: d.email || '', full_name: d.full_name || '', address: d.address || '' })
      }
    })
  }, [auth.accessToken])

  useEffect(() => {
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const handleSave = async (e) => {
    e.preventDefault()
    setSaving(true)
    const body = {}
    if (form.email) body.email = form.email
    if (form.full_name) body.full_name = form.full_name
    if (form.address) body.address = form.address
    const r = await api.updateProfile(body, auth.accessToken)
    setSaving(false)
    if (r.ok) {
      setToast({ message: 'Cập nhật hồ sơ thành công!', type: 'success' })
      if (r.data?.data) setProfile(r.data.data)
    } else {
      setToast({ message: r.data?.message || 'Cập nhật thất bại.', type: 'error' })
    }
  }

  const handleLogout = async () => {
    if (auth.accessToken) {
      await api.logout(auth.accessToken, auth.refreshToken)
    }
    clearAuth()
    onNavigate('login')
  }

  const displayName = profile?.full_name || profile?.email || 'Người dùng'
  const initials = getInitials(profile?.full_name, profile?.email)

  return (
    <div className="dash-layout">
      <nav className="navbar">
        <div className="navbar-brand">
          <div className="navbar-brand-icon">🔐</div>
          AuthApp
        </div>
        <div className="navbar-right">
          <div className="dropdown-wrapper" ref={dropdownRef}>
            <button className="avatar-btn" onClick={() => setDropdownOpen((v) => !v)}>
              <div className="avatar-circle">{initials}</div>
              <span style={{ maxWidth: 140, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {displayName}
              </span>
              <span style={{ fontSize: 10, color: 'var(--muted)' }}>▼</span>
            </button>
            {dropdownOpen && (
              <div className="dropdown-menu">
                <div style={{ padding: '12px 16px', borderBottom: '1px solid var(--border)' }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)' }}>{displayName}</div>
                  <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 2 }}>{profile?.email}</div>
                </div>
                <button className="dropdown-item danger" onClick={handleLogout}>
                  🚪 Đăng xuất
                </button>
              </div>
            )}
          </div>
        </div>
      </nav>

      <div className="dash-content">
        <div className="dash-welcome">
          <h1>Xin chào, {displayName} 👋</h1>
          <p>Quản lý thông tin tài khoản của bạn bên dưới.</p>
        </div>

        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">Thông tin cá nhân</div>
              <div className="card-subtitle">Thông tin tài khoản hiện tại</div>
            </div>
            <div className="avatar-circle lg">{initials}</div>
          </div>
          <div className="user-info-grid">
            <div className="info-item">
              <label>User ID</label>
              <div className="info-val">
                <span className="badge badge-primary">#{profile?.id || auth.userId || '—'}</span>
              </div>
            </div>
            <div className="info-item">
              <label>Trạng thái</label>
              <div className="info-val">
                <span className="badge badge-green">● Hoạt động</span>
              </div>
            </div>
            <div className="info-item">
              <label>Email</label>
              <div className="info-val">{profile?.email || '—'}</div>
            </div>
            <div className="info-item">
              <label>Họ và tên</label>
              <div className="info-val">{profile?.full_name || '—'}</div>
            </div>
            {(auth.uuid || profile?.uuid) && (
              <div className="info-item" style={{ gridColumn: '1 / -1' }}>
                <label>UUID</label>
                <div className="info-val" style={{ fontFamily: 'monospace', fontSize: 12, color: 'var(--muted)' }}>
                  {auth.uuid || profile?.uuid}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">Cập nhật hồ sơ</div>
              <div className="card-subtitle">Chỉnh sửa thông tin cá nhân</div>
            </div>
          </div>
          <form onSubmit={handleSave}>
            <div className="form-row">
              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  placeholder="email@example.com"
                />
              </div>
              <div className="form-group">
                <label>Họ và tên</label>
                <input
                  type="text"
                  value={form.full_name}
                  onChange={(e) => setForm((f) => ({ ...f, full_name: e.target.value }))}
                  placeholder="Nguyễn Văn A"
                />
              </div>
            </div>
            <div className="form-group">
              <label>Địa chỉ</label>
              <input
                type="text"
                value={form.address}
                onChange={(e) => setForm((f) => ({ ...f, address: e.target.value }))}
                placeholder="Hà Nội, Việt Nam"
              />
            </div>
            <div className="form-actions">
              <button
                type="submit"
                className="btn btn-primary btn-sm"
                style={{ width: 'auto' }}
                disabled={saving}
              >
                {saving ? <><span className="spinner" style={{ width: 14, height: 14 }} /> Đang lưu...</> : '💾 Lưu thay đổi'}
              </button>
            </div>
          </form>
        </div>
      </div>

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  )
}
