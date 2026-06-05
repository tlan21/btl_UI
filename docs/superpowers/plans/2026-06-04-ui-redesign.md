# UI Redesign — Real Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the developer-demo sidebar UI with a production-style web app: Login, Register, Forgot Password pages (centered, clean), auto-redirect to Dashboard after login.

**Architecture:** State-based routing in App.jsx (`page` state). Unauthenticated users see auth pages (centered card layout). Authenticated users see Dashboard (navbar + content). AuthContext holds tokens and drives the auth guard.

**Tech Stack:** React 18, Vite, `@react-oauth/google` (already installed), existing `api.js` and `AuthContext.jsx` unchanged.

---

## File Map

| Action | File |
|--------|------|
| Rewrite | `src/index.css` |
| New | `src/pages/AuthLayout.jsx` |
| Rewrite | `src/pages/LoginPage.jsx` |
| Rewrite | `src/pages/RegisterPage.jsx` |
| Rewrite | `src/pages/ForgotPasswordPage.jsx` |
| New | `src/pages/DashboardPage.jsx` |
| Rewrite | `src/App.jsx` |
| Delete | `src/components/Sidebar.jsx` |
| Delete | `src/components/JwtClaims.jsx` |
| Delete | `src/pages/ProfilePage.jsx` |
| Delete | `src/pages/TokenPage.jsx` |
| Delete | `src/pages/LogoutPage.jsx` |
| Delete | `src/pages/GatewayPage.jsx` |
| Delete | `src/pages/OAuthPage.jsx` |
| Keep | `src/context/AuthContext.jsx`, `src/api.js`, `src/utils.js`, `src/main.jsx` |

---

## Task 1: Rewrite index.css — Light Theme

**Files:**
- Modify: `src/index.css`

- [ ] **Step 1: Replace entire index.css with light theme**

```css
/* src/index.css */
:root {
  --bg: #f5f7fa;
  --surface: #ffffff;
  --surface2: #f9fafb;
  --border: #e5e7eb;
  --primary: #4f46e5;
  --primary-hover: #4338ca;
  --primary-light: #eef2ff;
  --green: #059669;
  --green-light: #ecfdf5;
  --red: #dc2626;
  --red-light: #fef2f2;
  --yellow: #d97706;
  --text: #111827;
  --text2: #374151;
  --muted: #6b7280;
  --muted2: #9ca3af;
  --r: 10px;
  --font: 'Inter', 'Segoe UI', system-ui, sans-serif;
  --shadow: 0 1px 3px rgba(0,0,0,.08), 0 1px 2px rgba(0,0,0,.06);
  --shadow-md: 0 4px 6px rgba(0,0,0,.07), 0 2px 4px rgba(0,0,0,.06);
  --shadow-lg: 0 10px 25px rgba(0,0,0,.1), 0 4px 10px rgba(0,0,0,.05);
}

* { box-sizing: border-box; margin: 0; padding: 0; }
body {
  background: var(--bg);
  color: var(--text);
  font-family: var(--font);
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
}
a { color: var(--primary); text-decoration: none; }
a:hover { text-decoration: underline; }
input, select, textarea { font-family: var(--font); }

/* ── Auth layout (centered card) ── */
.auth-wrapper {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: linear-gradient(135deg, #f0f4ff 0%, #faf5ff 100%);
}
.auth-logo {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 28px;
}
.auth-logo-icon {
  width: 40px;
  height: 40px;
  background: var(--primary);
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 20px;
}
.auth-logo-name {
  font-size: 22px;
  font-weight: 700;
  color: var(--text);
}
.auth-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: 36px 40px;
  width: 100%;
  max-width: 420px;
  box-shadow: var(--shadow-lg);
}
.auth-heading {
  font-size: 22px;
  font-weight: 700;
  color: var(--text);
  margin-bottom: 6px;
}
.auth-subheading {
  font-size: 14px;
  color: var(--muted);
  margin-bottom: 28px;
}
.auth-footer {
  margin-top: 12px;
  text-align: center;
  font-size: 13.5px;
  color: var(--muted);
}
.auth-footer a { color: var(--primary); font-weight: 500; }

/* ── Form elements ── */
.form-group { margin-bottom: 16px; }
.form-group label {
  display: block;
  font-size: 13.5px;
  font-weight: 500;
  color: var(--text2);
  margin-bottom: 6px;
}
input, select, textarea {
  width: 100%;
  background: var(--surface);
  border: 1px solid var(--border);
  color: var(--text);
  border-radius: 8px;
  padding: 10px 13px;
  font-size: 14px;
  outline: none;
  transition: border-color 0.15s, box-shadow 0.15s;
}
input:focus, select:focus, textarea:focus {
  border-color: var(--primary);
  box-shadow: 0 0 0 3px rgba(79,70,229,.1);
}
input::placeholder { color: var(--muted2); }
.input-wrapper { position: relative; }
.input-wrapper input { padding-right: 42px; }
.input-toggle {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  cursor: pointer;
  color: var(--muted);
  font-size: 16px;
  padding: 0;
  line-height: 1;
}
.input-toggle:hover { color: var(--text2); }
.field-error {
  font-size: 12px;
  color: var(--red);
  margin-top: 4px;
}

/* ── Buttons ── */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  border: none;
  transition: all 0.15s;
  white-space: nowrap;
}
.btn:disabled { opacity: 0.6; cursor: not-allowed; }
.btn-primary {
  background: var(--primary);
  color: #fff;
  padding: 11px 20px;
  width: 100%;
}
.btn-primary:hover:not(:disabled) { background: var(--primary-hover); }
.btn-outline {
  background: transparent;
  border: 1px solid var(--border);
  color: var(--text2);
  padding: 10px 20px;
}
.btn-outline:hover:not(:disabled) { border-color: var(--primary); color: var(--primary); background: var(--primary-light); }
.btn-ghost {
  background: none;
  border: none;
  color: var(--muted);
  padding: 6px 10px;
  font-size: 13px;
}
.btn-ghost:hover { color: var(--text); background: var(--surface2); }
.btn-danger {
  background: var(--red);
  color: #fff;
  padding: 10px 20px;
}
.btn-danger:hover:not(:disabled) { background: #b91c1c; }
.btn-sm { padding: 6px 12px; font-size: 13px; }
.btn-block { width: 100%; }

/* ── Google button ── */
.btn-google {
  width: 100%;
  background: var(--surface);
  color: var(--text2);
  border: 1px solid var(--border);
  padding: 10px 20px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  transition: background 0.15s, border-color 0.15s;
}
.btn-google:hover:not(:disabled) { background: var(--surface2); border-color: #c7c7c7; }
.btn-google:disabled { opacity: 0.6; cursor: not-allowed; }

/* ── Divider ── */
.divider {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 20px 0;
  color: var(--muted);
  font-size: 13px;
}
.divider::before, .divider::after { content: ''; flex: 1; height: 1px; background: var(--border); }

/* ── Alert ── */
.alert {
  padding: 12px 14px;
  border-radius: 8px;
  font-size: 13.5px;
  margin-bottom: 16px;
  display: flex;
  align-items: flex-start;
  gap: 8px;
}
.alert-error { background: var(--red-light); border: 1px solid #fca5a5; color: #991b1b; }
.alert-success { background: var(--green-light); border: 1px solid #6ee7b7; color: #065f46; }
.alert-info { background: var(--primary-light); border: 1px solid #a5b4fc; color: #3730a3; }

/* ── Dashboard layout ── */
.dash-layout { min-height: 100vh; background: var(--bg); display: flex; flex-direction: column; }

/* ── Navbar ── */
.navbar {
  background: var(--surface);
  border-bottom: 1px solid var(--border);
  padding: 0 24px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  box-shadow: var(--shadow);
  position: sticky;
  top: 0;
  z-index: 100;
}
.navbar-brand {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 17px;
  font-weight: 700;
  color: var(--text);
  text-decoration: none;
}
.navbar-brand-icon {
  width: 32px;
  height: 32px;
  background: var(--primary);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 16px;
}
.navbar-right { display: flex; align-items: center; gap: 12px; }
.avatar-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  background: none;
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 6px 12px;
  cursor: pointer;
  font-size: 13.5px;
  color: var(--text2);
  transition: background 0.15s;
}
.avatar-btn:hover { background: var(--surface2); }
.avatar-circle {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: var(--primary);
  color: #fff;
  font-size: 12px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.avatar-circle.lg {
  width: 64px;
  height: 64px;
  font-size: 24px;
  border-radius: 50%;
}

/* ── Dropdown ── */
.dropdown-wrapper { position: relative; }
.dropdown-menu {
  position: absolute;
  right: 0;
  top: calc(100% + 6px);
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 10px;
  box-shadow: var(--shadow-md);
  min-width: 180px;
  z-index: 200;
  overflow: hidden;
}
.dropdown-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 16px;
  font-size: 13.5px;
  color: var(--text2);
  cursor: pointer;
  transition: background 0.1s;
  border: none;
  background: none;
  width: 100%;
  text-align: left;
}
.dropdown-item:hover { background: var(--surface2); }
.dropdown-item.danger { color: var(--red); }
.dropdown-item.danger:hover { background: var(--red-light); }
.dropdown-divider { height: 1px; background: var(--border); }

/* ── Dashboard content ── */
.dash-content { flex: 1; padding: 32px 24px; max-width: 860px; margin: 0 auto; width: 100%; }
.dash-welcome {
  margin-bottom: 28px;
}
.dash-welcome h1 { font-size: 24px; font-weight: 700; color: var(--text); }
.dash-welcome p { font-size: 14px; color: var(--muted); margin-top: 4px; }

/* ── Cards ── */
.card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--r);
  padding: 24px;
  margin-bottom: 20px;
  box-shadow: var(--shadow);
}
.card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
}
.card-title {
  font-size: 15px;
  font-weight: 600;
  color: var(--text);
}
.card-subtitle { font-size: 13px; color: var(--muted); margin-top: 2px; }

/* ── User info grid ── */
.user-info-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  margin-top: 16px;
}
.info-item label {
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: .05em;
  color: var(--muted);
  display: block;
  margin-bottom: 3px;
}
.info-item .info-val {
  font-size: 14px;
  color: var(--text);
  word-break: break-all;
}
.badge {
  display: inline-block;
  padding: 2px 10px;
  border-radius: 99px;
  font-size: 12px;
  font-weight: 600;
}
.badge-primary { background: var(--primary-light); color: var(--primary); }
.badge-green { background: var(--green-light); color: var(--green); }

/* ── Form row ── */
.form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.form-actions { margin-top: 20px; display: flex; gap: 10px; }

/* ── Spinner ── */
.spinner {
  display: inline-block;
  width: 16px;
  height: 16px;
  border: 2px solid rgba(255,255,255,.4);
  border-top-color: #fff;
  border-radius: 50%;
  animation: spin .6s linear infinite;
}
.spinner.dark {
  border-color: rgba(79,70,229,.3);
  border-top-color: var(--primary);
}
@keyframes spin { to { transform: rotate(360deg); } }

/* ── Toast ── */
.toast-container {
  position: fixed;
  bottom: 24px;
  right: 24px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  z-index: 9999;
}
.toast {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 10px;
  padding: 12px 16px;
  font-size: 13.5px;
  max-width: 320px;
  display: flex;
  align-items: center;
  gap: 10px;
  box-shadow: var(--shadow-md);
  animation: slide-in 0.2s ease-out;
}
.toast.success { border-color: #6ee7b7; }
.toast.error { border-color: #fca5a5; }
@keyframes slide-in { from { transform: translateX(100%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }

/* ── Responsive ── */
@media (max-width: 600px) {
  .auth-card { padding: 28px 20px; }
  .user-info-grid { grid-template-columns: 1fr; }
  .form-row { grid-template-columns: 1fr; }
  .dash-content { padding: 20px 16px; }
}
```

- [ ] **Step 2: Verify dev server still starts**

```bash
cd D:/btl_auth/ui && npm run dev
```
Expected: no errors in terminal, page loads (will look broken until App.jsx is updated — OK).

---

## Task 2: Create AuthLayout.jsx

**Files:**
- Create: `src/pages/AuthLayout.jsx`

- [ ] **Step 1: Create the file**

```jsx
// src/pages/AuthLayout.jsx
export default function AuthLayout({ children }) {
  return (
    <div className="auth-wrapper">
      <div className="auth-logo">
        <div className="auth-logo-icon">🔐</div>
        <span className="auth-logo-name">AuthApp</span>
      </div>
      {children}
      <p style={{ marginTop: 24, fontSize: 12, color: 'var(--muted)' }}>
        © 2026 AuthApp. All rights reserved.
      </p>
    </div>
  )
}
```

---

## Task 3: Rewrite LoginPage.jsx

**Files:**
- Modify: `src/pages/LoginPage.jsx`

- [ ] **Step 1: Replace with new clean login page**

```jsx
// src/pages/LoginPage.jsx
import { useState } from 'react'
import { useGoogleLogin } from '@react-oauth/google'
import { api } from '../api'
import { useAuth } from '../context/AuthContext'
import AuthLayout from './AuthLayout'

export default function LoginPage({ onNavigate }) {
  const { setTokens } = useAuth()
  const [form, setForm] = useState({ identifier: '', password: '' })
  const [showPw, setShowPw] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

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
    if (r.ok && r.data.access_token) {
      setTokens(r.data)
      onNavigate('dashboard')
    } else {
      setError(r.data?.message || r.data?.error || 'Email hoặc mật khẩu không đúng.')
    }
  }

  const googleLogin = useGoogleLogin({
    onSuccess: async (resp) => {
      setLoading(true)
      const r = await api.loginOAuth({
        provider: 'google',
        id_token: resp.credential || resp.access_token,
        metadata: { device_id: 'web-' + Math.random().toString(36).slice(2, 10) },
      })
      setLoading(false)
      if (r.ok && r.data.access_token) {
        setTokens(r.data)
        onNavigate('dashboard')
      } else {
        setError(r.data?.message || 'Đăng nhập Google thất bại.')
      }
    },
    onError: () => setError('Đăng nhập Google thất bại.'),
    flow: 'implicit',
  })

  return (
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
  )
}
```

---

## Task 4: Rewrite RegisterPage.jsx

**Files:**
- Modify: `src/pages/RegisterPage.jsx`

- [ ] **Step 1: Replace with clean register page**

```jsx
// src/pages/RegisterPage.jsx
import { useState } from 'react'
import { api } from '../api'
import { useAuth } from '../context/AuthContext'
import AuthLayout from './AuthLayout'

export default function RegisterPage({ onNavigate }) {
  const { setTokens } = useAuth()
  const [form, setForm] = useState({ email: '', full_name: '', password: '', confirm: '' })
  const [showPw, setShowPw] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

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
    if (r.ok && r.data.access_token) {
      setTokens(r.data)
      onNavigate('dashboard')
    } else {
      setError(r.data?.message || r.data?.error || 'Đăng ký thất bại. Vui lòng thử lại.')
    }
  }

  return (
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
  )
}
```

---

## Task 5: Rewrite ForgotPasswordPage.jsx

**Files:**
- Modify: `src/pages/ForgotPasswordPage.jsx`

- [ ] **Step 1: Replace with clean forgot password page**

```jsx
// src/pages/ForgotPasswordPage.jsx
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
    if (!identifier) {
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
```

---

## Task 6: Create DashboardPage.jsx

**Files:**
- Create: `src/pages/DashboardPage.jsx`

- [ ] **Step 1: Create dashboard page**

```jsx
// src/pages/DashboardPage.jsx
import { useState, useEffect, useRef } from 'react'
import { api } from '../api'
import { useAuth } from '../context/AuthContext'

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

function Toast({ message, type, onClose }) {
  useEffect(() => {
    const t = setTimeout(onClose, 3000)
    return () => clearTimeout(t)
  }, [onClose])
  return (
    <div className={`toast ${type}`}>
      {type === 'success' ? '✅' : '⚠️'} {message}
    </div>
  )
}

export default function DashboardPage({ onNavigate }) {
  const { auth, clearAuth } = useAuth()
  const [profile, setProfile] = useState(null)
  const [form, setForm] = useState({ email: '', full_name: '', address: '' })
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState(null)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const dropdownRef = useRef(null)

  // Load profile on mount
  useEffect(() => {
    if (!auth.accessToken) return
    api.getProfile(auth.accessToken).then((r) => {
      if (r.ok && r.data?.data) {
        const d = r.data.data
        setProfile(d)
        setForm({
          email: d.email || '',
          full_name: d.full_name || '',
          address: d.address || '',
        })
      }
    })
  }, [auth.accessToken])

  // Close dropdown on outside click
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
      await api.logout(auth.accessToken)
    }
    clearAuth()
    onNavigate('login')
  }

  const displayName = profile?.full_name || profile?.email || 'Người dùng'
  const initials = getInitials(profile?.full_name, profile?.email)

  return (
    <div className="dash-layout">
      {/* Navbar */}
      <nav className="navbar">
        <div className="navbar-brand">
          <div className="navbar-brand-icon">🔐</div>
          AuthApp
        </div>
        <div className="navbar-right">
          <div className="dropdown-wrapper" ref={dropdownRef}>
            <button className="avatar-btn" onClick={() => setDropdownOpen((v) => !v)}>
              <div className="avatar-circle">{initials}</div>
              <span style={{ maxWidth: 120, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {displayName}
              </span>
              <span style={{ fontSize: 10 }}>▼</span>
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

      {/* Content */}
      <div className="dash-content">
        <div className="dash-welcome">
          <h1>Xin chào, {displayName} 👋</h1>
          <p>Quản lý thông tin tài khoản của bạn bên dưới.</p>
        </div>

        {/* Profile info card */}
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
                <span className="badge badge-primary">#{profile?.id || auth.userId}</span>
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
            <div className="info-item" style={{ gridColumn: '1 / -1' }}>
              <label>UUID</label>
              <div className="info-val" style={{ fontFamily: 'monospace', fontSize: 12, color: 'var(--muted)' }}>
                {auth.uuid || profile?.uuid || '—'}
              </div>
            </div>
          </div>
        </div>

        {/* Edit form card */}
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
              <button type="submit" className="btn btn-primary btn-sm" style={{ width: 'auto' }} disabled={saving}>
                {saving ? <><span className="spinner" /> Đang lưu...</> : '💾 Lưu thay đổi'}
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Toast */}
      {toast && (
        <div className="toast-container">
          <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />
        </div>
      )}
    </div>
  )
}
```

---

## Task 7: Rewrite App.jsx

**Files:**
- Modify: `src/App.jsx`

- [ ] **Step 1: Replace App.jsx with state-based routing + auth guard**

```jsx
// src/App.jsx
import { useEffect } from 'react'
import { AuthProvider, useAuth } from './context/AuthContext'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import ForgotPasswordPage from './pages/ForgotPasswordPage'
import DashboardPage from './pages/DashboardPage'

function AppInner() {
  const { auth, page, setPage } = useAuth()

  // Auth guard: if logged in and on auth page → go to dashboard
  useEffect(() => {
    if (auth.accessToken && (!page || page === 'login' || page === 'register' || page === 'forgot')) {
      setPage('dashboard')
    }
    if (!auth.accessToken && page === 'dashboard') {
      setPage('login')
    }
  }, [auth.accessToken, page, setPage])

  const currentPage = page || (auth.accessToken ? 'dashboard' : 'login')

  if (currentPage === 'dashboard' && auth.accessToken) {
    return <DashboardPage onNavigate={setPage} />
  }
  if (currentPage === 'register') {
    return <RegisterPage onNavigate={setPage} />
  }
  if (currentPage === 'forgot') {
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
```

- [ ] **Step 2: Update AuthContext.jsx to add `page` state**

```jsx
// src/context/AuthContext.jsx
import { createContext, useContext, useState, useCallback } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState({
    accessToken: null,
    refreshToken: null,
    userId: null,
    uuid: null,
  })
  const [page, setPage] = useState('login')

  const setTokens = useCallback((data) => {
    setAuth({
      accessToken: data.access_token || null,
      refreshToken: data.refresh_token || null,
      userId: data.user_id || null,
      uuid: data.uuid || null,
    })
  }, [])

  const clearAuth = useCallback(() => {
    setAuth({ accessToken: null, refreshToken: null, userId: null, uuid: null })
    setPage('login')
  }, [])

  return (
    <AuthContext.Provider value={{ auth, setTokens, clearAuth, page, setPage }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
```

---

## Task 8: Delete unused files

**Files:**
- Delete: `src/components/Sidebar.jsx`
- Delete: `src/components/JwtClaims.jsx`
- Delete: `src/components/RespViewer.jsx`
- Delete: `src/pages/ProfilePage.jsx`
- Delete: `src/pages/TokenPage.jsx`
- Delete: `src/pages/LogoutPage.jsx`
- Delete: `src/pages/GatewayPage.jsx`
- Delete: `src/pages/OAuthPage.jsx`

- [ ] **Step 1: Delete files**

```bash
cd D:/btl_auth/ui
rm src/components/Sidebar.jsx
rm src/components/JwtClaims.jsx
rm src/components/RespViewer.jsx
rm src/pages/ProfilePage.jsx
rm src/pages/TokenPage.jsx
rm src/pages/LogoutPage.jsx
rm src/pages/GatewayPage.jsx
rm src/pages/OAuthPage.jsx
```

- [ ] **Step 2: Verify build is clean**

```bash
npm run build 2>&1 | tail -20
```
Expected: `✓ built in` with no errors.

- [ ] **Step 3: Start dev server and verify all 4 pages render**

```bash
npm run dev
```

Open `http://localhost:3000`:
- Default shows Login page (centered card, light background)
- "Đăng ký ngay" → Register page
- "Quên mật khẩu?" → Forgot Password page
- After login → Dashboard with navbar and profile cards
- Logout → back to Login

---

## Self-Review

**Spec coverage:**
- ✅ Light theme → Task 1
- ✅ AuthLayout centered card → Task 2
- ✅ Login page with Google OAuth → Task 3
- ✅ Register page → Task 4
- ✅ Forgot password page → Task 5
- ✅ Dashboard with navbar + welcome + edit form → Task 6
- ✅ State-based routing + auth guard → Task 7
- ✅ Remove unused files → Task 8

**Placeholder scan:** None found.

**Type consistency:**
- `onNavigate` prop: consistent across LoginPage, RegisterPage, ForgotPasswordPage, DashboardPage
- `page`/`setPage` in AuthContext consumed by AppInner
- `api.*` calls match existing `src/api.js` exports
